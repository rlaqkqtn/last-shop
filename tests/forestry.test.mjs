import test from 'node:test'
import assert from 'node:assert/strict'
import {toolInfo,manageTool,toolError,stump,migrateForest} from '../src/forestry.js'
import {trees,fieldBlocked,nearbyTree,clearTree,stepField} from '../src/field65.js'
import {newWorld} from '../src/world64.js'
const base={day:6,world64:newWorld(),gold:15000,lootItems:[{id:'trash',qty:3},{id:'horn',qty:6}]}
const t=trees.find(t=>!fieldBlocked(base,[t.x+20,t.y])&&nearbyTree(base,[t.x+20,t.y])===t)
const p=[t.x+20,t.y],center=[t.x,t.y]
for(const key of ['axe','saw'])test(key+' ownership, durability, reload, regrowth',()=>{
  const order=manageTool(base,key,'order'),ready=manageTool(order,key,'equip')
  const empty={...ready,world64:{...ready.world64,toolStats:{[key]:{durability:0}}}}
  for(const s of [base,order,empty]){
    assert.ok(toolError(s,key))
    assert.equal(clearTree(s,p,t.id,key),s)
  }
  assert.equal(toolInfo(manageTool(empty,key,'repair'),key).durability,10)
  const cut=JSON.parse(JSON.stringify(clearTree(ready,p,t.id,key)))
  assert.equal(toolInfo(cut,key).durability,9)
  assert.deepEqual(cut.world64.felled[t.id],{id:t.id,x:t.x,y:t.y,day:6})
  assert.equal(fieldBlocked({...cut,day:7},center),false)
  assert.equal(stump({...cut,day:8},t.id),false)
  const grown={...cut,day:13}
  assert.ok(fieldBlocked(grown,center))
  assert.notDeepEqual(stepField(grown,center,1,0,.04),center)
  assert.equal(stump({day:7,world64:migrateForest({felled:{[t.id]:true}},5,trees)},t.id),false)
})
test('upgrade stages and payment validation',()=>{
  let s=manageTool(base,'axe','order')
  for(const [i,max] of [15,25,40,60,100].entries()){
    const poor={...s,gold:0,lootItems:[]}
    for(const a of ['gold','loot'])assert.equal(manageTool(poor,'axe',a,i),poor)
    const cash=manageTool(s,'axe','gold',i)
    assert.equal(s.gold-cash.gold,[300,600,1000,1800,3000][i])
    s=i<2?cash:manageTool(s,'axe','loot',i)
    assert.equal(toolInfo(s,'axe').max,max)
    assert.equal(manageTool(s,'axe','gold',i),s)
  }
  assert.deepEqual(s.lootItems,[{id:'trash',qty:3}])
})
