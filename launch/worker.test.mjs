// SPDX-License-Identifier: AGPL-3.0-only
import {test,after} from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import worker from '../worker.js'

const db=new DatabaseSync(':memory:')
after(()=>db.close())
const source=readFileSync(new URL('../worker.js',import.meta.url),'utf8')
db.exec(source.match(/^\/\/ (CREATE TABLE members.*)$/m)[1])
const published='11111111-1111-4111-8111-111111111111'
const pending='22222222-2222-4222-8222-222222222222'
db.exec("INSERT INTO members(id,hash,alias) VALUES('demo','fixture-only','Example')")
for(const [id,state] of [[published,'approved'],[pending,'pending']]){
  db.prepare("INSERT INTO posts(id,author,issue,module,version,edition,steps,state,created) VALUES(?,'demo',?,'l10n_id','19','Community','Synthetic example',?,1)").run(id,'Fixture '+state,state)
}
const DB={prepare(sql){
  const stmt=db.prepare(sql)
  let args=[]
  return {
    bind(...values){args=values;return this},
    first(){return stmt.get(...args)??null},
    all(){return {results:stmt.all(...args)}},
    run(){return {meta:stmt.run(...args)}}
  }
}}
const origin='https://hub.example'
const get=path=>worker.fetch(new Request(origin+path),{DB})
test('home displays submission warning and bilingual privacy notice',async()=>{
  const res=await get('/')
  assert.equal(res.status,200)
  const body=await res.text()
  for(const word of ['public-warning','hub-policies','الخصوصية'])assert.ok(body.includes(word))
})
test('sitemap includes only published fixture',async()=>{
  const res=await get('/sitemap.xml')
  assert.equal(res.status,200)
  const body=await res.text()
  assert.ok(body.includes(published))
  assert.ok(!body.includes(pending))
})
test('published detail renders',async()=>{
  const res=await get('/issue/'+published)
  assert.equal(res.status,200)
  assert.match(await res.text(),/Fixture approved/)
})
test('pending detail stays unpublished',async()=>{
  assert.equal((await get('/issue/'+pending)).status,404)
})
test('anonymous feed omits pending records and account hashes',async()=>{
  const req=new Request(origin+'/api',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify({action:'read'})})
  const res=await worker.fetch(req,{DB})
  assert.equal(res.status,200)
  const data=await res.json()
  assert.ok(data.posts.some(p=>p.id===published))
  assert.doesNotMatch(JSON.stringify(data),/Fixture pending|fixture-only/)
})
