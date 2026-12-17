import {AVATAR_PRESETS} from '../src/avatarPresets57.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {newWorld,acceptGuard,helpGuard,guardNeeds,canEnter,relocate,nightRemaining,workTick} from '../src/world64.js'
import {canMeetOldWoman,donatePizza,canUseAltar} from '../src/secretRoute.js'
import {depositAltar,equipDemon} from '../src/altar.js'
import {makeLootOffers} from '../src/raidLoot.js'
import {resolveOffer} from '../src/transactions.js'
import {quoteRaise,saleLimit} from '../src/negotiation.js'
import {stepPhase,walkPose} from '../src/walkPose67.js'
const reload=x=>JSON.parse(JSON.stringify(x))
const base={day:6,region:0,gold:3000,world64:newWorld()}
test('night clock survives travel and save',()=>{
  const s={...base,day:8,dayResult:'win'}
  assert.equal(nightRemaining(s),240)
  const t=workTick(s,8)
  assert.equal(nightRemaining(reload({...t,world64:{...t.world64,location:'move1'}})),239)
  assert.equal(nightRemaining({...base,world64:{restElapsed:301}}),239)
})
test('guard request survives reload and delivery is idempotent',()=>{
  for(const [id,[icon]] of Object.entries(guardNeeds)){
    const s=reload(acceptGuard({...base,items:[{id:1,icon,stock:1}]},id))
    assert.ok(s.world64.flags['request-'+id])
    assert.equal(canEnter(s,id),false)
    const done=reload(helpGuard(s,id))
    assert.ok(canEnter(done,id))
    assert.equal(done.items[0].stock,0)
    assert.equal(helpGuard(done,id),done)
  }
})
test('two relocation branches preserve pizza and altar progression',()=>{
  for(const home of ['move1','move2']){
    let s=relocate({...base,world64:{...newWorld(),faction:home==='move1'?'kingdom':'demon',location:home}},home)
    assert.equal(s.world64.home,home)
    assert.equal(canMeetOldWoman(s),false)
    s={...s,firstBossCleared:true,secretRoute:'hungry',items:[{id:13,icon:'icon-pizza',stock:10}]}
    for(let i=0;i<10;i++){assert.equal(s.secretRoute,'hungry');s=reload(donatePizza(s))}
    assert.equal(s.items[0].stock,0)
    assert.equal(s.secretRoute,'open')
    s={...s,demonRecipeKnown:true,lootItems:['horn','gem','coin','cloth','orb','scale'].map(id=>({id,qty:40}))}
    assert.ok(canUseAltar(s))
    for(const x of s.lootItems)s=reload(depositAltar(s,x.id))
    assert.equal(s.lootItems.length,0)
    assert.ok(equipDemon(s).demonEquipped)
  }
})
test('different loot, full quantity, no duplicate payment',()=>{
  const offers=makeLootOffers([{i:1},{i:0}],1,false,0,()=>.49)
  assert.notEqual(offers[0].id,offers[1].id)
  let s={...base,rating:3,lootItems:[],pendingOffers:offers}
  for(const o of offers){
    assert.equal(o.quantity,2)
    s=resolveOffer(s,o,2,10)
    assert.equal(resolveOffer(s,o,2,10),s)
  }
  assert.deepEqual(s.lootItems.map(x=>x.qty),[2,2])
  assert.equal(s.gold,2960)
})
test('quotes reflect personality, budget, remaining patience and price step',()=>{
  const item={price:100,icon:'sword'}
  const h={max:100,left:100,personality:'성급함',gold:150,preference:'sword'}
  const q=quoteRaise(h,item,90,2)
  assert.ok(q.accepted)
  assert.equal(q.limit,saleLimit({...h,left:q.left},item,2))
  assert.ok(quoteRaise({...h,personality:'느긋함'},item,90,2).left>q.left)
  assert.ok(quoteRaise(h,item,90,2,5).left<q.left)
  assert.equal(quoteRaise({...h,gold:94},item,90,2).price,90)
  assert.equal(quoteRaise({...h,left:1},item,90,2).accepted,false)
})
test('walking phases return to idle',()=>{
  for(const preset of AVATAR_PRESETS)assert.equal(walkPose(preset,'front',3).mirrorFeet,true)
  for(const d of ['front','back','left','right']){
    assert.deepEqual([1,11,21,31,0].map(n=>walkPose({},d,stepPhase(n)).frame),[1,0,1,0,0])
  }
})

test('forest method stays separate from the first boss encounter',()=>{
  const forest={...base,secretRoute:'open',demonRecipeKnown:true,world64:{flags:{demonMethod:true,witchMethod:true}}}
  assert.ok(canUseAltar(forest))
  assert.equal(canMeetOldWoman(forest),false)
  assert.equal(canUseAltar({...forest,world64:newWorld()}),false)
  assert.equal(canUseAltar({...forest,endless:true}),true)
})
