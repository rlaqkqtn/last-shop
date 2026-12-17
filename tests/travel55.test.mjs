import assert from 'node:assert/strict'
import {TRAVEL_COST,buyTravelTicket} from '../src/adventure.js'
assert.equal(TRAVEL_COST,50000)
const s={computer:true,gold:49999}
assert.equal(buyTravelTicket(s),s)
for(const gold of [50000,50001,60000]){const n=buyTravelTicket({...s,gold});assert.equal(n.gold,gold-50000);assert.equal(n.endingId,'travel');assert.equal(n.ended,true)}
assert.equal(buyTravelTicket({...s,gold:50000,endless:true}).endingId,'travel')
for(const flags of [{computer:false},{computerBroken:true},{tutorial:true},{ended:true}]){const x={...s,gold:50000,...flags};assert.equal(buyTravelTicket(x),x)}
console.log('PASS: travel price 50000 G, insufficient funds, exact payment and unchanged restrictions.')
