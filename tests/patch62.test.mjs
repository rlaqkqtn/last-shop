import assert from 'node:assert/strict';
import {DEFAULT_KEYS,cleanKeys,keyHeld,debugAvailable,debugOrder,debugTable,buyTech,TECH_NAME} from '../src/debug62.js';
import {catalog} from '../src/items.js';
import {collectParcels,ENDINGS} from '../src/adventure.js';
import {cityLife} from '../src/cityLife.js';
import {readFileSync} from 'node:fs';
const s={gold:5000,day:12,region:1,items:catalog.map(x=>({...x,stock:0})),parcelOrders:[]};
const c=buyTech(s,'computer');assert(c.computer&&!c.fridge);assert.equal(c.gold,3500);assert.equal(buyTech(c,'computer'),c);const d=buyTech(c,'debugTable');assert(d.debugTable);assert.equal(d.gold,3200);assert(buyTech(d,'phone').phone);assert.equal(buyTech(s,'phone'),s);assert(!debugAvailable(d,DEFAULT_KEYS));assert(debugAvailable(d,{...DEFAULT_KEYS,interact:'p'}));assert(!debugAvailable({...d,computerBroken:true},{...DEFAULT_KEYS,interact:'p'}));
assert.deepEqual(cleanKeys({...DEFAULT_KEYS,interact:'p'}),{...DEFAULT_KEYS,interact:'p'});assert.deepEqual(cleanKeys({...DEFAULT_KEYS,interact:'w'}),DEFAULT_KEYS);assert(keyHeld(new Set(['arrowup']),DEFAULT_KEYS,'up'));assert(!keyHeld(new Set(['w']),{...DEFAULT_KEYS,up:'i'},'up'));assert(keyHeld(new Set(['i']),{...DEFAULT_KEYS,up:'i'},'up'));
for(let region=0;region<4;region++){const table=debugTable({...d,region});assert.equal(new Set(table.map(x=>x.code)).size,table.length);assert(table.find(x=>x.code==='1').name.includes('검'));assert(table.find(x=>x.code==='0').name.includes('방패'));assert(table.every(x=>/^[01]+$/.test(x.code)))}
assert.equal(debugOrder(d,'x1',0).state,d);assert.equal(debugOrder(c,'1',0).state,c);assert.equal(debugOrder({...d,day:30},'1',0).state.ended,undefined);assert.equal(debugOrder(d,'1',.0999).state.endingId,'debugCheat');const next=debugOrder(d,'1',.1).state;assert(!next.ended);assert.equal(next.parcelOrders[0].day,13);assert.equal(next.gold,d.gold);const got=collectParcels({...next,day:13});assert.equal(got.items.find(x=>x.id===next.parcelOrders[0].id).stock,1);assert.equal(got.parcelOrders.length,0);
let hits=0;for(let i=0;i<1000;i++)if(debugOrder(d,'0',i/1000).state.ended)hits++;assert.equal(hits,100);assert(ENDINGS.some(x=>x[0]==='debugCheat'));assert(cityLife('town',1).people.some(x=>x.name===TECH_NAME));
const cinema=readFileSync(new URL('../src/Cinematics.jsx',import.meta.url),'utf8');assert(cinema.includes("{auto&&<div className='cinema-timeline'"));console.log('PASS: 10% deterministic threshold, exact binary codes, regional mapping, free parcel delivery, device purchase, key bindings, ending and conditional progress.');
