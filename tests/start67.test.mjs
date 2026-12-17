import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {test} from 'node:test'
import {sellGroupedLoot} from '../src/transactions.js'
import {homeServiceNPCs, stepField, fieldBlocked} from '../src/field65.js'
import {newWorld} from '../src/world64.js'
import {terrainAt, objects, width, height} from '../src/terrain67.js'

test('dealer charges per item across batches and ignores rejected sales', () => {
  const s = {day:6, gold:0, rating:5, patternSeed:1, lootItems:[3,7].map((qty,i) =>
    ({id:'horn', value:100, acquiredDay:i+1, qty}))}
  const sell = (state,n) => sellGroupedLoot(state,'horn',n,false,0)
  const bulk = sell(s,10)
  assert.equal(bulk.rating*20,80)
  let single = s
  for(let i=0;i<10;i++) single = sell(single,1)
  assert.deepEqual(single,bulk)
  assert.equal(sell({...s,rating:.05},1).rating,0)
  for(const n of [0,1.5,11]) assert.equal(sell(s,n),s)
})

test('walk out of overlapping residents and roaming merchants', () => {
  const s = {day:6, fieldClock:3000, world64:{...newWorld(),home:'move1',location:'move1'}}
  const people = homeServiceNPCs(s)
  for(const id of ['local-walker','roamer-0','local-taxi']){
    const {x,y} = people.find(n=>n.id===id)
    assert.equal(fieldBlocked(s,[x,y]),id==='local-taxi')
    if(id!=='local-taxi') assert.ok(stepField(s,[x,y],1,0,.02)[0]>x)
  }
})

test('all original map tiles including inclusive endpoints and separate objects', () => {
  const raw = readFileSync(new URL('../handoff/WORLD_MAP_ORIGINAL.txt',import.meta.url),'utf8')
  const original = JSON.parse(raw.slice(raw.indexOf('{"title"')))
  assert.deepEqual([width,height],[256,256])
  assert.deepEqual(objects,[])
  const grid = Array.from({length:256},()=>Array(256).fill('풀밭'))
  for(const [y,a,b,t] of original.terrain_runs)
    for(let x=a;x<=b;x++) grid[y][x]=t
  grid.forEach((row,y)=>row.forEach((tile,x)=>assert.equal(terrainAt(x,y),tile)))
  for(const x of [-1,256,.5]) assert.equal(terrainAt(x,1),null)
})
