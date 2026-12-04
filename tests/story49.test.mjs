import assert from 'node:assert/strict'
import {bossFor,action} from '../src/campaign.js'
import {ENDINGS,castleBattle,finishEnding,rearPathOpen} from '../src/adventure.js'
import {partnerAvailable,recruit,partnerActive,expirePartner,partnerBattle,rivalBattle,departureDue,markDeparture} from '../src/story49.js'
import {visitCouple} from '../src/town.js'
import {catalog} from '../src/items.js'
assert.equal(ENDINGS.length,31);assert.equal(new Set(ENDINGS.map(e=>e[0] )).size,31)
let s={day:3,region:0,patternSeed:0,items:catalog,equipment:{weapon:catalog.find(x=>x.icon==='icon-sword').id,shield:catalog.find(x=>x.icon==='icon-shield').id,armor:catalog.find(x=>x.icon==='icon-armor').id}}
assert(partnerAvailable(s));s=recruit(s);assert(partnerActive(s));assert(partnerActive({...s,day:5}));assert(!partnerActive({...s,day:6}));assert.equal(expirePartner({...s,day:6}).partner.status,'failed');assert.equal(partnerBattle({...s,equipment:{}},1),null)
for(let i=1;i<=4;i++){const b=partnerBattle(s,i);assert.equal(b.team.length,2);assert.equal(b.castleStage,i);assert(b.partnerBattle);assert.equal(b.enemies.length,1)}
assert(rivalBattle(s).rival);assert.equal(finishEnding(s,'happyFamily').endingId,'happyFamily');assert(!finishEnding({...s,endless:true},'happyFamily').ended)
for(let d=1;d<=100;d++)for(let r=1;r<=3;r++){const a=bossFor(d,0,false,r),b=bossFor(d,0,false,r-1);assert(a.hp>b.hp);assert(a.atk>=b.atk);assert(a.def>b.def);assert.equal(a.isBoss,d%4===0)}
let w={day:5,dayResult:'win',wedding:{attended:true,day:4,argumentDay:null}};assert.equal(visitCouple(w,()=>.49).wedding.argumentDay,5);assert.equal(visitCouple(w,()=>.5).wedding.argumentDay,null);w=visitCouple(w,()=>.1);assert(!departureDue(w));assert(!rearPathOpen(w));w={...w,day:6};assert(departureDue(w));assert(!departureDue(markDeparture(w)));assert(rearPathOpen(markDeparture(w)));assert.equal(markDeparture(w).wedding.departureDay,6)
console.log('PASS: 31 endings, 3-day deadline, 4 partner battles, 400 regional boss cases, 50% argument, next-night taxi, rear path.')
