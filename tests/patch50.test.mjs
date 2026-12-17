import assert from 'node:assert/strict'
import {JOBS,attendWedding} from '../src/town.js'
import {JOB_GOODS,goodsForJob,chooseJobDemand,eligibleJobs} from '../src/jobDemand.js'
import {demandPool,officialGoods,unlockDay} from '../src/marketRules.js'
import {acceptsItem} from '../src/visitors.js'
import {catalog} from '../src/items.js'
import {canMeetOldWoman} from '../src/secretRoute.js'
import {nextDayState} from '../src/transactions.js'
import {readyParcels,collectParcels} from '../src/adventure.js'
import {walk,portalAt,blocked} from '../src/movement.js'
import {normalizeLibrary,saveSlot,clearSlot,writeLibrary,readLibrary} from '../src/designLibrary.js'
let n=0
for(let r=0;r<4;r++)for(let day=1;day<=100;day++){
 const pool=demandPool(day,r,1)
 for(const job of JOBS){const goods=goodsForJob(job,day,r,1);for(const icon of goods){assert(JOB_GOODS[job].includes(icon));assert(icon==='icon-banana'||pool.includes(icon));assert(officialGoods(day,r).some(x=>x.icon===icon));if(!r&&unlockDay(icon)>1)assert(day>unlockDay(icon));n++}}
 for(let i=0;i<20;i++){const d=chooseJobDemand(day,r,1);assert(d.goods.includes(d.icon));assert(JOB_GOODS[d.job].includes(d.icon));assert(acceptsItem({job:d.job,preference:d.icon}, {icon:d.icon}));n++}
}
for(const [icon,d] of [['icon-armor',3],['icon-potion-red',4],['icon-staff',8],['icon-book',10],['icon-potion-blue',8],['icon-mace',17],['icon-shuriken',12],['icon-talisman',15],['icon-pizza',19],['icon-ticket',22]]){assert(!demandPool(d,0).includes(icon));assert(demandPool(d+1,0).includes(icon))}
assert(!eligibleJobs(1).some(j=>j.job==='마법사'))
assert(!acceptsItem({job:'기사',preference:'icon-staff'},{icon:'icon-staff'}));assert(acceptsItem({poor:true},{icon:'icon-staff'}));assert(acceptsItem({personality:'바나나'},{icon:'icon-staff'}))
assert(!canMeetOldWoman({day:4,firstBossCleared:true}));assert(canMeetOldWoman({day:5,firstBossCleared:true}));assert(!canMeetOldWoman({day:5,firstBossCleared:false}))
assert(blocked('shop',20,145,{night:false}));assert(!blocked('shop',20,145,{night:true}));assert(blocked('shop',200,145,{night:true}))
assert.deepEqual(portalAt('town',{x:595,y:156},{wedding:true}),['wedding','up']);assert.deepEqual(portalAt('deliveryYard',{x:34,y:195},{secretOpen:true}),['secretEntry','left']);assert.deepEqual(portalAt('deliveryYard',{x:440,y:275},{tunnel:true}),['bazaarTunnel','right']);assert(!portalAt('deliveryYard',{x:34,y:195},{}))
const s={day:1,dayResult:'win',gold:500,rent:150,orders:[{id:3,day:2}],parcelOrders:[{id:4,qty:2,day:2}],items:catalog,lootItems:[],rating:3.5,party:[],pendingOffers:[],progress:{}}
const next=nextDayState(s,x=>x,()=>.9);assert.equal(next.day,2);assert.equal(next.items.find(x=>x.id===3).stock,s.items.find(x=>x.id===3).stock);assert.equal(readyParcels(next).reduce((n,x)=>n+x.qty,0),3);const got=collectParcels(next);assert.equal(got.items.find(x=>x.id===3).stock,s.items.find(x=>x.id===3).stock+1);assert.equal(readyParcels(got).length,0);assert.equal(collectParcels(got),got)
const w=attendWedding({day:4,dayResult:'win',gold:100,rating:3,wedding:{day:4,region:0,attended:false}});assert(w.wedding.attended);assert.equal(w.gold,50)
let store={};globalThis.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>{store[k]=v}};const pixels=Array(256).fill('#bbaacc');let lib=saveSlot(normalizeLibrary(),0,'검',pixels);lib.designs[3]=pixels;assert(writeLibrary(lib));assert.deepEqual(readLibrary(),lib);assert.equal(clearSlot(readLibrary(),0).slots[0],null)
console.log(`PASS: ${n} job/demand checks, 10 unlock-day checks, special customers, gates, quest, portals, parcel collection, wedding, persistent designs.`)
