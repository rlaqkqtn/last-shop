import assert from 'node:assert/strict'
import {catalog,itemsData} from '../src/items.js'
import {regionAllows,regionalGoods,officialGoods,forgeInventory,regionGrade} from '../src/marketRules.js'
import {weddingFor,moveRegion,coffee,speedBoost,computerUse,repair,serviceAt,food,feedPig,pigAccess,returned,rearChoice} from '../src/world53.js'
import {rollWedding,attendWedding,visitCouple} from '../src/town.js'
import {sellBatch} from '../src/transactions.js'
import {sellUsed} from '../src/usedGoods.js'
import {gearSlot,wear,canLineage,rearPathOpen,ENDINGS,finishEnding,castleGearReady,checkout} from '../src/adventure.js'
import {cityLife} from '../src/cityLife.js'
import {walk,portalAt,blocked} from '../src/movement.js'
import {acceptsItem} from '../src/visitors.js'
let count=0;
for(let r=0;r<4;r++){
 const valid=new Set(regionalGoods(r).map(x=>x.id));
 for(const x of catalog){assert.equal(regionAllows(x,r),valid.has(x.baseId||x.id));count++}
 for(const day of [1,5,14,30]){assert(officialGoods(day,r).every(x=>regionAllows(x,r)));assert(forgeInventory(catalog.map(x=>({...x,stock:1})),day,r).every(x=>regionAllows(x,r)))}
 for(const x of regionalGoods(r).filter(x=>['icon-sword','icon-armor','icon-shield','icon-staff','icon-book','icon-shuriken','icon-talisman','icon-mace'].includes(x.icon)))if(r)assert(x.name.includes(regionGrade(r)),x.name)
}
let s={region:0,day:5,gold:100000,rating:3,firstBossCleared:true,dayResult:'win',wedding:null,items:catalog.map(x=>({...x,stock:2})),equipment:{},lootItems:[],weddings:{}};
s=rollWedding(s,()=>0);assert.equal(s.wedding.region,0);assert.equal(moveRegion(s,1,1200,300),s);s=attendWedding(s);assert(s.wedding.attended);const old=s.wedding;s=moveRegion(s,1,1200,300);assert.equal(s.wedding,null);assert.equal(weddingFor(s,0),old);s=rollWedding(s,()=>0);assert.equal(s.wedding.region,1);s=attendWedding(s);assert.equal(rollWedding({...s,day:6},()=>0).wedding,s.wedding);assert.equal(visitCouple({...s,day:6},()=>0).wedding.argumentDay,null);
const batch={id:'crown',qty:5,value:100};s={...s,lootItems:[batch],rating:4};assert(Math.abs(sellBatch(s,batch,5,false,0).rating-3.5)<1e-9);assert.equal(sellBatch(s,batch,5,true,0).rating,4);assert(Math.abs(sellUsed({...s,usedItems:[{uid:'a',itemId:3,type:'equipment',tier:1,condition:50,basePrice:125}]},'a',0,1).rating-3.9)<1e-9);
assert(!pigAccess(s));assert(acceptsItem({pig:true},{icon:'icon-pizza'}));assert(!acceptsItem({pig:true},{icon:'icon-sword'}));const early={...s,day:18};assert.equal(feedPig(early,13,false),early);const fed=feedPig({...s,day:19},13,true);assert(pigAccess(fed));assert.equal(fed.gold,s.gold);assert.equal(fed.items.find(x=>x.id===13).stock,s.items.find(x=>x.id===13).stock-1);
const c=coffee(s,1000);assert.equal(speedBoost(c,300999),1.35);assert.equal(speedBoost(c,301000),1);const broken=computerUse({...s,computer:true},()=>.399);assert(broken.computerBroken);assert(!computerUse({...s,computer:true},()=>.4).computerBroken);assert.equal(checkout(broken,{13:1},false),broken);assert(!repair(broken).computerBroken);
const w={...s,region:0,day:8,wedding:{attended:true,departureSeen:true,departureDay:8},equipment:{}};assert(rearPathOpen(w));assert(!returned(w));assert(!canLineage(w));const later={...w,day:9};assert(returned(later));assert(!canLineage(later));for(const id of [3,7,8,9,10,11,14]){if([8,9,10,11].includes(id))assert.equal(wear(later,id),later);const held=wear({...later,day:22},id);assert.equal(rearChoice(held),id===14?'bananaLast':'lineage');assert(canLineage(held))}assert(!canLineage(wear(later,4)));assert.equal(gearSlot(catalog.find(x=>x.id===14)),'weapon');assert.equal(ENDINGS.length,31);assert.equal(finishEnding(later,'bananaLast').endingId,'bananaLast');assert.equal(finishEnding(s,'guarded').endingId,'guarded');assert(!castleGearReady(s));
assert.deepEqual(portalAt('crossroads',{x:22,y:210},{townRegion:1}),['pigVillage','left']);assert.deepEqual(portalAt('crossroads',{x:22,y:210},{oldTown:true}),['bananaCastle','left']);assert.deepEqual(portalAt('crossroads',{x:455,y:210},{townRegion:1}),['castle','right']);assert.deepEqual(portalAt('town',{x:360,y:440},{townRegion:1}),['crossroads','down']);
let doors=0;for(const [room,r] of [['city',0],['town',1],['town',2],['town',3]]){const [w,h]=room==='city'?[480,320]:[720,460];const ctx={large:true,night:true,townRegion:r,atHome:true,oldTown:r===0,couple:true,wedding:true};const p=room==='city'?{x:240,y:300}:{x:92,y:420};const q=[p],seen=new Set([`${p.x},${p.y}`]);for(let i=0;i<q.length;i++)for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const n=walk(room,q[i],dx,dy,4,w,h,ctx),k=`${n.x},${n.y}`;if(!seen.has(k)){seen.add(k);q.push(n)}}for(const b of cityLife(room,r).buildings){assert(q.some(p=>!blocked(room,p.x,p.y,ctx)&&serviceAt(room,r,p)?.name===b.name&&portalAt(room,p,ctx)?.[0]==='facilityEntry'),b.name);doors++}}
assert.deepEqual(portalAt('facility',{x:240,y:300},{}),['facilityBack','down']);assert.deepEqual(portalAt('pigVillage',{x:240,y:300},{}),['castleBack','down']);
console.log(`PASS: ${count} regional item checks, ${doors} reachable facility entrances, wedding history, 2%p per item, pig trade, coffee expiry, computer repair, two endings and return gating.`)
