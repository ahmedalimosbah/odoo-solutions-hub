// SPDX-License-Identifier: AGPL-3.0-only
import {test,after} from 'node:test'
import assert from 'node:assert/strict'
import {db,worker,origin,get,DB,published,pending} from './fixture.mjs'
after(()=>db.close())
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
