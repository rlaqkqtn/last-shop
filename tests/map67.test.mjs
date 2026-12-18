import assert from 'node:assert/strict'
import {test} from 'node:test'
import {newWorld,acceptGuard,helpGuard,guardNeeds,canEnter,skipRest} from '../src/world64.js'
import {fieldBlocked,trees,nearbyTree,clearTree,pointOf,sentries,guardNear,MAP_SCHEMA,savedPosition,spawnAt} from '../src/field65.js'
import {fieldTerrain,toField} from '../src/map67.js'
import {nextDayState} from '../src/transactions.js'
import {defaultOrder,shopLayout,swapFurniture} from '../src/layout67.js'
import {trackAction,afterSuccess,goals} from '../src/guide67.js'
import {pickUp,unload} from '../src/progression66.js'

const s={day:6,world64:newWorld(),gold:2000,rent:150,items:[],orders:[],lootItems:[]}
test('actual field uses the original districts, both lakes and cliffs',()=>{
  for(const k of ['home','move1','move2','banana','carrot','pig','kingdom','castle','apple'])
    assert.equal(fieldTerrain(pointOf(k)),'흙길',k)
  for(const p of [[70,5],[188,160],[3,200]]){
    assert.ok(['물','절벽'].includes(fieldTerrain(toField(p))))
    assert.ok(fieldBlocked(s,toField(p)))
  }
  assert.notEqual(MAP_SCHEMA,654)
  assert.deepEqual(savedPosition({...s,world64:{...s.world64,mapSchema:654,mapPos:[100,100]}}),spawnAt(s))
})
test('only nearby trees can be cleared, removed collision persists for both tools',()=>{
  const t=trees.find(t=>!fieldBlocked(s,[t.x+20,t.y]) && nearbyTree(s,[t.x+20,t.y])===t)
  const p=[t.x+20,t.y]
  for(const tool of ['axe','saw']){
    assert.equal(clearTree(s,[0,0],t.id,tool),s)
    assert.ok(fieldBlocked(s,[t.x,t.y]))
    const equipped={...s,world64:{...s.world64,forestTools:[tool],activeTool:tool}}
    const next=JSON.parse(JSON.stringify(clearTree(equipped,p,t.id,tool)))
    assert.equal(fieldBlocked(next,[t.x,t.y]),false)
    assert.equal(clearTree(next,p,t.id,tool),next)
  }
})
test('guard supplies unlock only the intended area, once, without consuming equipment',()=>{
  for(const [id,[icon]] of Object.entries(guardNeeds)){
    const guard=sentries.find(g=>g.area===id)
    assert.equal(guardNear(s,guard.post).area,id)
    assert.ok(fieldBlocked(s,guard.post))
    const base={...s,items:[{id:1,stock:2,icon}]}
    assert.equal(helpGuard(base,id),base)
    const accepted=acceptGuard(base,id)
    const equipped={...accepted,equipment:{weapon:1}}
    assert.equal(helpGuard(equipped,id),equipped)
    const n=JSON.parse(JSON.stringify(helpGuard(accepted,id)))
    assert.equal(n.items[0].stock,1)
    assert.ok(canEnter(n,id))
    assert.ok(!fieldBlocked(n,guard.post))
    assert.equal(helpGuard(n,id),n)
    assert.equal(canEnter(n,id==='pig'?'carrot':'pig'),false)
  }
  assert.equal(skipRest(s,true,x=>nextDayState(x,a=>a,()=>.99)).day,7)
})
test('shop furniture stays within back wall and corrupted layouts fall back',()=>{
  const widths={equipment:140,potion:140,board:52}
  for(const a of defaultOrder)for(const b of defaultOrder){
    const order=swapFurniture(defaultOrder,a,b)
    const layout=shopLayout(JSON.parse(JSON.stringify(order)))
    let right=0
    for(const key of order){
      assert.ok(layout[key]>right)
      right=layout[key]+widths[key]
      assert.ok(right<400)
    }
  }
  assert.equal(shopLayout(['board','board','potion']).board,326)
})
test('guide advances only on successful actions and carries over into storage',()=>{
  const a={...s,items:[{id:1,stock:0}],parcelOrders:[{id:1,day:6,qty:5}]}
  assert.equal(afterSuccess(a,a,'order'),a)
  assert.ok(!goals(a).some(([k])=>k==='order'))
  const b=trackAction(a,pickUp(a))
  assert.ok(b.guide67.pickup&&!b.guide67.unload)
  assert.ok(trackAction(b,unload(b)).guide67.unload)
})
