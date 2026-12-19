// SPDX-License-Identifier: AGPL-3.0-only
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import worker from '../worker.js'

const db=new DatabaseSync(':memory:')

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
export {db,worker,origin,get,DB,published,pending}
