import assert from 'node:assert/strict'
import {portalAt} from '../src/movement.js'
import {leftVillage} from '../src/sideVillages.js'
import {ENDINGS} from '../src/adventure.js'
import {residentsFor} from '../src/residents56.js'
for(let r=0;r<4;r++){
 assert.deepEqual(portalAt('town',{x:360,y:440},{townRegion:r}),['crossroads','down'])
 const exit=portalAt('crossroads',{x:22,y:210},{townRegion:r})
 if(r<2)assert.deepEqual(exit,[leftVillage(r),'left'])
 else assert.ok(!exit)
}
for(const room of ['robotVillage','mirrorVillage'])assert.deepEqual(residentsFor(room),[])
for(const id of ['robotCEO','mirrorShop','bad'])assert.ok(!ENDINGS.some(e=>e[0]===id))
