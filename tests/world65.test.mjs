import assert from 'node:assert/strict';
import {newWorld,world,changeWorld,weekendTick,restSeconds,isLateDay,canExplore,routeTo,PLACES,EDGES,edgeOpen,flag,chooseFaction,factionBalance,nightShouldStart,nightShouldClose,canPurchase} from '../src/world64.js';
import {nextDayState} from '../src/transactions.js';
const base={day:6,world64:newWorld(),gold:2500,rating:3.5,rent:150,party:[],orders:[],lootItems:[],pendingOffers:[],items:[],progress:{},seen:{}};
const advance=s=>nextDayState(s,l=>l,()=>.99);
for(const id of Object.keys(PLACES))if(id!=='city')assert(routeTo(base,id).length,id);
assert(!routeTo(base,'city').length);assert(routeTo(flag(base,'portal'),'city').length);
for(const e of EDGES.filter(e=>e.gate||['magic','old','portal','broken'].includes(e.type)))assert(!edgeOpen(base,e),e.id);
let s=weekendTick(changeWorld(base,{restElapsed:299}),false,advance);assert.equal(restSeconds(s),300);
s=weekendTick(changeWorld(s,{restElapsed:539}),true,advance);assert.equal(s.day,7);assert.equal(s.rating,3.5);assert.equal(s.gold,2500);assert(!isLateDay(s));
s=weekendTick(changeWorld({...s,day:7},{restElapsed:539}),true,advance);assert.equal(s.day,8);assert.equal(s.rating,2.75);assert.equal(s.dayResult,'late');assert(isLateDay(s));assert.equal(weekendTick(s,true,advance),s);assert(!canExplore(s));assert.equal(world(s).location,world(s).home);assert.equal(world(s).exploring,false);
let normal=weekendTick(changeWorld({...base,day:7},{restElapsed:539}),false,advance);assert.equal(normal.day,8);assert.equal(normal.rating,3.5);assert.equal(normal.dayResult,null);assert(!isLateDay(normal));assert(!canExplore(normal));
assert.equal(weekendTick(changeWorld({...base,day:7,rating:.3},{restElapsed:539}),true,advance).rating,0);
let trade=changeWorld({...base,day:8,dayResult:'win'},{choice:'both'});assert(nightShouldStart(trade));assert(!canPurchase(trade));assert(!nightShouldStart({...trade,pendingOffers:[{}]}));
trade=changeWorld(trade,{nightDay:8,nightArrivals:2});assert(!nightShouldStart(trade));assert(!nightShouldClose(trade,0));assert(!canPurchase(trade));
trade=changeWorld(trade,{nightArrivals:3});assert(!nightShouldClose(trade,1));assert(nightShouldClose(trade,0));trade=changeWorld(trade,{nightClosed:8});assert(canPurchase(trade));
assert(canPurchase(changeWorld(trade,{choice:'hero'})));assert(!canExplore(trade));
assert.equal(factionBalance(base),60);
for(const [side,home,location,balance] of [['kingdom','move1','pig',65],['demon','move2','banana',55]]){
 const before=changeWorld({...base,day:5,dayResult:'win'},{kingDeclined:side==='demon'});
 const after=chooseFaction(before,side);assert.equal(factionBalance(after),balance);assert.equal(chooseFaction(after,side),after);
}
console.log('PASS: week timer, missed sales, -15%p, automatic monster/purchase phases, faction balance and ordinary routes.');

const early=changeWorld({...base,day:4,dayResult:'win'},{choice:'both'});
assert(!nightShouldStart(early));
