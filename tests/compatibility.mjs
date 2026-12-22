import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import worker from '../worker.js';
const src=readFileSync(new URL('../worker.js',import.meta.url),'utf8');
const page=JSON.parse(src.split('\n')[7].slice('const page = '.length,-1));
for(const m of page.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)) new Function(m[1]);
assert(page.includes('Installed module version (latest_version)'));
assert(page.includes('General with localization trigger'));
const db=new DatabaseSync(':memory:');
db.exec("CREATE TABLE members(id TEXT PRIMARY KEY,hash TEXT UNIQUE NOT NULL,alias TEXT COLLATE NOCASE UNIQUE NOT NULL,admin INTEGER DEFAULT 0,profile TEXT DEFAULT '',visible INTEGER DEFAULT 0,created INTEGER); CREATE TABLE posts(id TEXT PRIMARY KEY,author TEXT REFERENCES members(id),parent TEXT,issue TEXT,module TEXT,version TEXT,edition TEXT,steps TEXT,state TEXT DEFAULT 'pending',created INTEGER); CREATE INDEX bystate ON posts(state,created); CREATE INDEX byauthor ON posts(author,created);");
const env={DB:{prepare(sql){return {bind(...args){return {first:async()=>db.prepare(sql).get(...args),all:async()=>({results:db.prepare(sql).all(...args)}),run:async()=>({meta:{changes:Number(db.prepare(sql).run(...args).changes)}})}}}},async batch(stmts){db.exec('BEGIN');try{const out=[];for(const st of stmts)out.push(await st.run());db.exec('COMMIT');return out}catch(e){db.exec('ROLLBACK');throw e}}}};
const origin='https://test.example';const call=async (action,fields={})=>{const r=await worker.fetch(new Request(origin+'/api',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json','CF-Connecting-IP':'127.0.0.1'},body:JSON.stringify({action,...fields})}),env);return {status:r.status,data:await r.json()}};
let device=crypto.randomUUID();
let test={guestName:'Test Contributor',kind:'open',issue:'Saudi generic EDI example',module:'l10n_sa_edi',version:'19',edition:'Enterprise',steps:'Steps to reproduce an EDI error in a test database.',deployment:'Odoo Online',region:'SA:edi',device,moduleVersion:'19.0.1.3',serverVersion:'saas~19.1',build:'abcdef123456',buildDate:'2026-12-20',fiscalCountry:'sa',chartTemplate:'sa',installedLocalizations:'l10n_sa_edi, l10n_sa, l10n_sa',scope:'General with localization trigger',affectedModule:'account_edi',triggerModule:'l10n_sa_edi'};
let res=await call('submit',test);assert.equal(res.status,200,JSON.stringify(res));let row=db.prepare("SELECT id FROM posts WHERE issue=?").get(test.issue);assert(row);
let stored=JSON.parse(db.prepare('SELECT info FROM hub_case WHERE post=?').get(row.id).info);
assert.equal(stored.fiscalCountry,'SA');assert.equal(stored.installedLocalizations,'l10n_sa, l10n_sa_edi');assert.equal(stored.moduleVersion,'19.0.1.3');assert.equal(stored.scope,'General with localization trigger');assert.equal(stored.affectedModule,'account_edi');
res=await call('submit',{...test,issue:'bad build',buildDate:'2026-02-30'});assert.equal(res.status,400);res=await call('submit',{...test,issue:'bad module list',installedLocalizations:'account, l10n_sa'});assert.equal(res.status,400);
res=await call('submit',{guestName:'Legacy Tester',kind:'solved',issue:'Old metadata still works',module:'sale',version:'18',edition:'Community',steps:'Old records can still be submitted without new fields.',device});assert.equal(res.status,200);
db.prepare("UPDATE posts SET state='approved'").run();
let read=await call('read',{device});assert.equal(read.status,200,JSON.stringify(read));assert.equal(read.data.posts.find(p=>p.id===row.id).details.triggerModule,'l10n_sa_edi');
let guide=read.data.posts.find(x=>x.pr);
let device2=crypto.randomUUID();let trial={id:guide.id,outcome:1,version:'19',edition:'Enterprise',build:'abc123',moduleVersion:'19.0.1.3',fiscalCountry:'SA',chartTemplate:'sa',serverVersion:'19.0',deployment:'Odoo.sh',device:device2};
res=await call('testResult',trial);assert.equal(res.status,200,JSON.stringify(res));
res=await call('testResult',{...trial,moduleVersion:'19.0.1.4',device:crypto.randomUUID()});assert.equal(res.status,200,JSON.stringify(res));
read=await call('read',{device:device2});assert.equal(read.status,200);assert.equal(read.data.posts.find(p=>p.id===guide.id).tests.length,2);
res=await call('testResult',{...trial,outcome:-1});assert.equal(res.status,200);assert.equal(db.prepare('SELECT count(*) n FROM hub_trial_context').get().n,1);
console.log('PASS: worker syntax, browser scripts, backward-compatible submission, environment persistence, validation, test result partitioning and removal.');


const diagnostic={...test,issue:'Advanced diagnostic fixture',kind:'solved',scope:'Shared dependency',rootStatus:'Officially patched',affectedModule:'account_edi_ubl_cii',fixedBuild:'abcdef123456',patchUrl:'https://github.com/odoo/odoo/pull/12345',upgrade:'Module upgrade',rootCredit:'Example contributor',cleanDB:'Yes',origin:'Odoo Enterprise',customStatus:'Standard Odoo',moduleState:'to upgrade',companyCountry:'sa',taxCountry:'ae',taxGroupCountry:'ae',multiCompany:'Yes',crossCountry:'Yes',dependencies:'account_edi:19.0.1.0:installed, l10n_sa, account_edi:19.0.1.0:installed',ediEnvironment:'Simulation',regulatorySpec:'ZATCA Phase 2',libraries:'lxml 5.3.0',build:'odoo:19.0-20261220'};
res=await call('submit',diagnostic);assert.equal(res.status,200,JSON.stringify(res));
const diagId=db.prepare('SELECT id FROM posts WHERE issue=?').get(diagnostic.issue).id;
const diag=JSON.parse(db.prepare('SELECT info FROM hub_case WHERE post=?').get(diagId).info);
for(const k of ['scope','rootStatus','affectedModule','fixedBuild','patchUrl','upgrade','rootCredit','cleanDB','origin','customStatus','moduleState','multiCompany','crossCountry','ediEnvironment','regulatorySpec','libraries','build'])assert.equal(diag[k],diagnostic[k],k);
assert.equal(diag.companyCountry,'SA');assert.equal(diag.taxCountry,'AE');assert.equal(diag.taxGroupCountry,'AE');assert.equal(diag.dependencies,'account_edi:19.0.1.0:installed, l10n_sa');
for(const patch of [{cleanDB:'maybe'},{moduleState:'destroy'},{companyCountry:'ZZ'},{dependencies:'account_edi:<script>'},{patchUrl:'javascript:alert(1)'},{patchUrl:''},{affectedModule:''},{scope:'fake scope'},{origin:'fake origin'},{customStatus:'fake status'},{ediEnvironment:'fake environment'},{upgrade:'fake upgrade'},{libraries:'x'.repeat(501)}]){
 const invalid=await call('submit',{...diagnostic,...patch});assert.equal(invalid.status,400,JSON.stringify(patch));
}
db.prepare("UPDATE posts SET state='approved' WHERE id=?").run(diagId);
read=await call('read',{device});assert.equal(read.status,200);assert.deepEqual(read.data.posts.find(p=>p.id===diagId).details,diag);
assert.equal(read.data.posts.find(p=>p.id===row.id).details.affectedModule,'account_edi'); // previous fields intact
res=await call('submit',{...diagnostic,parent:diagId,guestName:'Root cause verifier',steps:'A clean database reproduces this diagnostic fixture; check the build.',relation:'Correction'});assert.equal(res.status,200,JSON.stringify(res));
assert.equal(db.prepare('SELECT COUNT(*) n FROM posts WHERE parent=?').get(diagId).n,1);
res=await call('testResult',{...trial,id:diagId,device:crypto.randomUUID(),cleanDB:'Yes',origin:'Odoo Enterprise',customStatus:'Standard Odoo',dependencies:'account_edi',ediEnvironment:'Simulation'});assert.equal(res.status,200,JSON.stringify(res));
read=await call('read',{device});assert.equal(read.data.posts.find(p=>p.id===diagId).tests[0].context.cleanDB,'Yes');
console.log('PASS: new diagnostics persist, validate, preserve existing records, support corrections and capture trial context.');
