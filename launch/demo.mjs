// SPDX-License-Identifier: AGPL-3.0-only
import {createServer} from 'node:http'
import {worker,DB,get,origin,published} from './fixture.mjs'
const local='http://127.0.0.1:8787'
createServer(async (req,res)=>{
  try {
    if(req.headers.host!=='127.0.0.1:8787')return res.writeHead(400).end()
    let response
    if(req.method==='GET' && /^\/(?:|contributors|search|issues|robots\.txt|sitemap\.xml|issue\/[a-f0-9-]+)(?:\?.*)?$/.test(req.url)){
      response=await get(req.url)
    }else if(req.method==='POST' && req.url==='/api' && req.headers.origin===local){
      let body=''
      for await(const chunk of req){body+=chunk;if(body.length>4096)return res.writeHead(413).end()}
      if(JSON.parse(body).action!=='read')return res.writeHead(403,{'Content-Type':'application/json'}).end('{"error":"Read-only local demo"}')
      response=await worker.fetch(new Request(origin+'/api',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:'{"action":"read"}'}),{DB})
      if(response.ok){
        const data=await response.json()
        response=Response.json({me:null,posts:data.posts.filter(p=>p.id===published)})
      }
    }else return res.writeHead(404).end()
    res.writeHead(response.status,Object.fromEntries(response.headers))
    res.end(await response.text())
  }catch{res.writeHead(400).end()}
}).listen(8787,'127.0.0.1',()=>console.log('Read-only local preview',local))
