export function wallet(hero,level){
 const error=[0,150,100,50,0][Number(level)]??0
 return error?Math.max(0,hero.gold-error)+'~'+(hero.gold+error)+' G':hero.gold+' G'
}
import {world,changeWorld} from './world64.js';
export const spentSkill=s=>3*Number(s.eye||0)+(s.haggle||0)+(s.speed||0)+(s.smith||0)+(s.carryLevel||0);
export const skillBalance=s=>Math.max(0,Math.floor((s.day||1)/3)+2*(s.bossWins||0)-spentSkill(s));
export const carryLimit=s=>4+2*Math.min(s.endless?10:5,Math.max(0,s.carryLevel||0));
export const carriedCount=s=>(s.carriedParcels||[]).reduce((n,p)=>n+p.qty,0);
export function pickUp(s){
 if(s.ended)return s;let remaining=carryLimit(s)-carriedCount(s);if(remaining<=0)return s;
 const carry=[...(s.carriedParcels||[])],orders=[];
 for(const p of s.parcelOrders||[]){const q=p.day<=s.day?Math.min(p.qty,remaining):0;if(q){carry.push({...p,qty:q});remaining-=q}if(p.qty>q)orders.push({...p,qty:p.qty-q});}
 return {...s,parcelOrders:orders,carriedParcels:carry};
}
export function unload(s){if(!carriedCount(s))return s;return {...s,carriedParcels:[],items:s.items.map(i=>({...i,stock:i.stock+(s.carriedParcels||[]).filter(p=>p.id===i.id).reduce((n,p)=>n+p.qty,0)}))};}
export const mounts={horse:{name:'말',cost:900,speed:258,areas:['move1','move2','central']},bananaCar:{name:'바나나 오토바이',cost:1800,speed:344,areas:['banana']},appleCar:{name:'사과 자동차',cost:3500,speed:688,areas:['apple']}};
export const mountsAt=id=>Object.entries(mounts).filter(([k,m])=>m.areas.includes(id));
export function buyMount(s,id,area){const m=mounts[id],w=world(s);if(!m||!m.areas.includes(area)||(w.location!==area&&!(id==='horse'&&w.home===area))||w.mounts?.includes(id)||s.gold<m.cost)return s;return changeWorld({...s,gold:s.gold-m.cost},{mounts:[...(w.mounts||[]),id]});}
export function rideMount(s,id,pos=world(s).mapPos){
 const w=world(s),parked={...w.parked}
 if(id&&!w.mounts?.includes(id))return s
 const old=parked[id]
 if(id&&old&&(!pos||Math.hypot(old[0]-pos[0],old[1]-pos[1])>44))return s
 if(w.vehicle&&pos)parked[w.vehicle]=pos
 if(id)delete parked[id]
 return changeWorld(s,{parked,vehicle:id||null})
}
