import {shopRegion} from './shopRegion67.js'
import {unlocked} from './marketRules.js'
import {catalog} from './items.js'
import {regionAllows,regionalGoods} from './marketRules.js'
export const DEFAULT_KEYS={up:'w',down:'s',left:'a',right:'d',interact:'e'};
export const KEY_OPTIONS=[...'abcdefghijklmnopqrstuvwxyz0123456789','arrowup','arrowdown','arrowleft','arrowright',' '];
export const keyLabel=k=>({' ':'Space',arrowup:'↑',arrowdown:'↓',arrowleft:'←',arrowright:'→'}[k]||k.toUpperCase());
export function cleanKeys(raw){const v={...DEFAULT_KEYS,...raw};return Object.keys(DEFAULT_KEYS).every(k=>KEY_OPTIONS.includes(v[k]))&&new Set(Object.keys(DEFAULT_KEYS).map(k=>v[k])).size===5?Object.fromEntries(Object.keys(DEFAULT_KEYS).map(k=>[k,v[k]])):{...DEFAULT_KEYS}}
export function keyHeld(held,bind,action){const arrows={up:'arrowup',down:'arrowdown',left:'arrowleft',right:'arrowright'};const alias=arrows[action];return held.has(bind[action])||!!(alias&&bind[action]===DEFAULT_KEYS[action]&&!Object.values(bind).includes(alias)&&held.has(alias))}
export const TECH_NAME='컴퓨터 애호가', COMPUTER_COST=1500, TABLE_COST=300, PHONE_COST=1200;
export const debugTable=s=>{const goods=regionalGoods(shopRegion(s)),sword=goods.find(x=>x.icon==='icon-sword'),shield=goods.find(x=>x.icon==='icon-shield');return catalog.filter(x=>regionAllows(x,shopRegion(s))&&unlocked(x,s.day)).map(x=>({id:x.id,name:x.name,code:x.id===sword?.id?'1':x.id===shield?.id?'0':'10'+x.id.toString(2)}))};
export function buyTech(s,kind){const cost={computer:COMPUTER_COST,debugTable:TABLE_COST,phone:PHONE_COST}[kind];if(!cost||s.ended||s.gold<cost||s[kind]||kind==='phone'&&(!s.computer||s.computerBroken))return s;return {...s,[kind]:true,gold:s.gold-cost}}
export const debugAvailable=(s,bind)=>!!(s.computer&&!s.computerBroken&&!s.ended&&!s.endless&&!s.tutorial&&bind.interact==='p');
export function debugOrder(s,code,roll){if(!s.computer||s.computerBroken||!s.debugTable||s.ended||s.endless||s.tutorial||s.day>=30)return {state:s,message:'주문 불가 · 컴퓨터, 코드표 및 배송 가능 날짜를 확인하세요.'};const x=debugTable(s).find(x=>x.code===code);if(!x)return {state:s,message:'INVALID ITEM CODE'};if(roll<.1)return {state:{...s,ended:true,endingId:'debugCheat'},message:'SYSTEM ALERT'};return {state:{...s,parcelOrders:[...(s.parcelOrders||[]),{id:x.id,qty:1,day:s.day+1}]},message:`ORDER OK · ${x.name} · 다음 날 배송`}}
