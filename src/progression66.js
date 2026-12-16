import {world,changeWorld} from './world64.js';
export const spentSkill=s=>(s.eye?5:0)+(s.haggle||0)+(s.speed||0)+(s.smith||0)+(s.carryLevel||0);
export const skillBalance=s=>Math.max(0,Math.floor((s.day||1)/3)-spentSkill(s));
export const carryLimit=s=>4+2*Math.min(8,Math.max(0,s.carryLevel||0));
export const carriedCount=s=>(s.carriedParcels||[]).reduce((n,p)=>n+p.qty,0);
export function pickUp(s){
 if(s.ended)return s;let remaining=carryLimit(s)-carriedCount(s);if(remaining<=0)return s;
 const carry=[...(s.carriedParcels||[])],orders=[];
 for(const p of s.parcelOrders||[]){const q=p.day<=s.day?Math.min(p.qty,remaining):0;if(q){carry.push({...p,qty:q});remaining-=q}if(p.qty>q)orders.push({...p,qty:p.qty-q});}
 return {...s,parcelOrders:orders,carriedParcels:carry};
}
export function unload(s){if(!carriedCount(s))return s;return {...s,carriedParcels:[],items:s.items.map(i=>({...i,stock:i.stock+(s.carriedParcels||[]).filter(p=>p.id===i.id).reduce((n,p)=>n+p.qty,0)}))};}
export const mounts={horse:{name:'말',cost:850,speed:260,areas:['move1','move2']},bananaCar:{name:'바나나 자동차',cost:2200,speed:335,areas:['banana']},appleCar:{name:'사과 자동차',cost:2400,speed:350,areas:['apple']}};
export const mountsAt=id=>Object.entries(mounts).filter(([k,m])=>m.areas.includes(id));
export function buyMount(s,id,area){const m=mounts[id],w=world(s);if(!m||!m.areas.includes(area)||(w.location!==area&&!(id==='horse'&&w.home===area))||w.mounts?.includes(id)||s.gold<m.cost)return s;return changeWorld({...s,gold:s.gold-m.cost},{mounts:[...(w.mounts||[]),id]});}
export function rideMount(s,id){const w=world(s);if(id&&!w.mounts?.includes(id))return s;return changeWorld(s,{vehicle:id||null});}
