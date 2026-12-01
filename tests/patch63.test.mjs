import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {catalog} from '../src/items.js';
import {regionAllows} from '../src/marketRules.js';
import {moveRegion,sellOldStock,oldStockValue} from '../src/world53.js';
import {nextDayState} from '../src/transactions.js';
const items=[{...catalog.find(x=>x.id===3),stock:4},{...catalog.find(x=>x.id===5),stock:2},{...catalog.find(x=>x.id===4),stock:3}];
let s={region:0,day:4,gold:10000,items,equipment:{weapon:3},wedding:null};
for(let r=1;r<=3;r++){
 let moved=moveRegion(s,r,1000,300);assert.equal(moved.region,r);assert.equal(moved.items[0].stock,4);assert.equal(regionAllows(items[0],r),false);assert.equal(oldStockValue(items[0]),75);
 let sold=sellOldStock(moved,3);assert.equal(sold.gold,9300);assert.equal(sold.items[0].stock,0);assert.equal(sold.equipment.weapon,undefined);assert.equal(sellOldStock(sold,3),sold);assert.equal(sellOldStock(sold,5),sold);assert.equal(oldStockValue(items[2]),58);assert.equal(sellOldStock(sold,4).gold,9474);
}
const rescued=nextDayState({day:2,gold:10,rent:150,rescueTickets:1,dayResult:'win',rating:4,orders:[],lootItems:[],party:[],pendingOffers:[]},x=>x,()=>.99);assert.equal(rescued.day,3);assert.equal(rescued.gold,10);assert.equal(rescued.rescueTickets,0);assert.deepEqual(rescued.rescueEvent,{day:3,amount:150});
const app=readFileSync(new URL('../src/App.jsx',import.meta.url),'utf8');assert(app.includes('if(!unlockNotice||dawn||rescuing)return'));assert(app.includes("unlockNotice&&!dawn&&!rescuing&&screen==='shop'"));assert(app.includes('achievementToast.length>0&&!dawn&&!rescuing&&!unlockNotice'));assert(app.includes('if(!achievementToast.length||dawn||state.rescueEvent||unlockNotice)return'));console.log('PASS: rescue settlement, notification guards, 60% buyback in regions 2–4, shared goods and double-sale rejection.');
