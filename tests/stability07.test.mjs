import test from 'node:test'
import assert from 'node:assert/strict'
import {newWorld,acceptGuard,helpGuard,relocate} from '../src/world64.js'
import {sentries,guardNear,guardPosition,homeServiceNPCs} from '../src/field65.js'
import {purchaseQuantity,resolveOffer} from '../src/transactions.js'
import {makeLootOffers} from '../src/raidLoot.js'
import {quoteRaise} from '../src/negotiation.js'
const reload=s=>JSON.parse(JSON.stringify(s))
const base={day:6,gold:2000,rating:2,world64:newWorld(),items:[{id:1,icon:'icon-potion-red',stock:2}]}
test('a request accepted before relocation remains deliverable after reload',()=>{
 const s=acceptGuard({...base,world64:{...newWorld(),location:'move1',faction:'kingdom'}},'pig')
 const moved=reload(relocate(s,'move1'))
 assert.equal(moved.world64.home,'move1')
 const g=sentries.find(x=>x.area==='pig')
 assert.equal(guardNear(moved,guardPosition(moved,g)).area,'pig')
 const done=reload(helpGuard(moved,'pig'))
 assert.equal(done.items[0].stock,1)
 assert.equal(done.world64.flags['trust-pig'],true)
 assert.equal(helpGuard(done,'pig'),done)
})
test('legacy completion hides only the recorded agent before a move',()=>{
 const s={...base,world64:{...newWorld(),residents:{'agent-move1':{quest:'completed'}}}}
 const agents=homeServiceNPCs(reload(s)).filter(n=>n.role==='agent')
 assert.ok(agents.some(n=>n.area==='move2'))
 assert.ok(!agents.some(n=>n.area==='move1'))
})
test('two offers use remaining funds and cannot be charged twice',()=>{
 const offers=makeLootOffers([{i:0},{i:1}],6,false,0,()=>.6)
 assert.notEqual(offers[0].id,offers[1].id)
 let s={...base,gold:offers[0].market*4+offers[1].market*2,pendingOffers:offers,lootItems:[]}
 for(const o of offers){
   const q=purchaseQuantity(o,s.gold)
   s=resolveOffer(s,o,q,o.market)
   assert.equal(resolveOffer(s,o,q,o.market),s)
 }
 assert.deepEqual(reload(s).lootItems.map(x=>x.qty),[4,2])
 assert.equal(s.gold,0)
})
test('positive patience and an affordable raise match the eye even below 15 percent',()=>{
 const h={personality:'성급함',left:18,max:100,gold:55}
 const q=quoteRaise(h,{price:100},50,2)
 assert.equal(q.limit,55)
 assert.equal(q.accepted,true)
 assert.equal(quoteRaise({...h,gold:54},{price:100},50,2).accepted,false)
})
