import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const workerSource=await readFile(new URL('./worker.js',import.meta.url),'utf8');
const worker=(await import('data:text/javascript;base64,'+Buffer.from(workerSource).toString('base64'))).default;
const url='https://test.example';
const DB={prepare(sql){return {bind(){return this},async first(){return null},async all(){return {results:[]}},async run(){return {meta:{changes:1}}}}}};
const env={DB};
test('recurring guide is discoverable, retains independent evidence, and starts without Hub votes',async()=>{
 const res=await worker.fetch(new Request(url+'/api',{method:'POST',headers:{Origin:url,'Content-Type':'application/json'},body:JSON.stringify({action:'read',device:'00000000-0000-4000-8000-000000000001'})}),env);
 assert.equal(res.status,200);const {posts}=await res.json();const p=posts.find(p=>p.id==='recurring-18-peppol-phonenumbers');
 assert.ok(p);assert.equal(p.scope,'standard');assert.equal(p.recurring.sources.length,3);assert.equal(new Set(p.recurring.sources.map(s=>s.author)).size,3);assert.equal(new Set(p.recurring.sources.map(s=>s.platform)).size,2);assert.equal(p.badge,'Community-reported fix');assert.equal(p.votes,0);assert.equal(p.misses,0);assert.ok(p.details.verify);assert.ok(p.affectedModules.includes('sale'));assert.ok(p.affectedModules.includes('account'));assert.ok(posts.some(p=>p.pr));
});
test('homepage and direct issue page compile; filters and source UI are present',async()=>{
 for(const route of ['/','/issues/recurring-18-peppol-phonenumbers']){
 const res=await worker.fetch(new Request(url+route),env);assert.equal(res.status,200);const html=await res.text();assert.match(html,/id="recurringFilter"/);assert.match(html,/id="scopeFilter"/);assert.match(html,/function recurringDetails/);for(const m of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi))new vm.Script(m[1]);if(route!=='/')assert.match(html,/account_peppol requires phonenumbers/);
 }
 const map=await worker.fetch(new Request(url+'/sitemap.xml'),env);assert.equal(map.status,200);assert.match(await map.text(),/recurring-18-peppol-phonenumbers/);
});
test('invalid or repeated report accounts do not confer recurring status',async()=>{
 const exports=workerSource.replace('export default {async fetch(req,env){','export const validateRecurring=isRecurringGuide; export default {async fetch(req,env){');
 const {validateRecurring}=await import('data:text/javascript;base64,'+Buffer.from(exports).toString('base64'));
 const a={url:'https://example.com/topic/1',author:'A',platform:'Forum',title:'Report'};const b={url:'https://example.com/topic/2',author:'B',platform:'Forum',title:'Report'};
 const g=sources=>({recurring:{signature:'error',sources}});
 assert.equal(validateRecurring(g([a])),false);assert.equal(validateRecurring(g([a,{...b,author:'A'}])),false);assert.equal(validateRecurring(g([a,{...b,url:a.url+'?lang=en'}])),false);assert.equal(validateRecurring(g([a,{...b,url:'javascript:alert(1)'}])),false);assert.equal(validateRecurring(g([a,b])),true);
});
