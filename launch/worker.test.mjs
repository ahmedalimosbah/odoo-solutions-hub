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

test('founder mark and bilingual artwork notice stay distinct from software',async()=>{
  const html=await (await get('/')).text()
  assert.match(html, /data:image\/webp;base64,[A-Za-z0-9+/=]+"><sup class="personal-mark">™<\/sup>/)
  assert.equal(html.split('class="personal-mark"').length,2)
  assert.ok(html.includes('Personal logo © 2026 Ahmed Musbah'))
  assert.ok(html.includes('حقوق الشعار الشخصي محفوظة لأحمد مصباح'))
})

test('release sample contains no bundled upstream guides',async()=>{
  const response=await worker.fetch(new Request(origin+'/api',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:'{"action":"read"}'}),{DB})
  assert.deepEqual((await response.json()).posts.map(post=>post.id),[published])
  assert.doesNotMatch(await (await get('/sitemap.xml')).text(),/odoo-\d+/)
})

test('contributors page is bilingual and works without DB or account access',async()=>{
  assert.ok((await (await get('/')).text()).includes('href="/contributors"'))
  const read=method=>worker.fetch(new Request(origin+'/contributors',{method}),{})
  const body=await (await read('GET')).text()
  for(const word of ['dir="rtl"','المساهمون','Ahmed Musbah','https://github.com/ahmedalimosbah/odoo-solutions-hub/issues'])assert.ok(body.includes(word))
  assert.equal(await (await read('HEAD')).text(),'')
  assert.equal((await read('POST')).status,405)
})
