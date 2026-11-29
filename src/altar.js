import {canUseAltar,canMeetOldWoman} from './secretRoute.js'
import {lootNames} from './loot.js'
import {BOSS_INTERVAL} from './campaign.js'
export const FRIDGE_COST=600
export const ALTAR_SLOTS=6
export const altarRequired=slots=>slots.length===0?10:30
export const altarCount=(items,id)=>items.reduce((n,x)=>n+(x.id===id?x.qty:0),0)
export function depositAltar(state,id){
 const slots=state.altarSlots||[]
 if(!canUseAltar(state)||slots.length>=ALTAR_SLOTS||!Object.hasOwn(lootNames,id)||slots.some(x=>x.id===id))return state
 const qty=altarRequired(slots)
 if(altarCount(state.lootItems,id)<qty)return state
 let remain=qty
 const lootItems=state.lootItems.flatMap(x=>{if(x.id!==id||!remain)return [x];const used=Math.min(remain,x.qty);remain-=used;return x.qty>used?[{...x,qty:x.qty-used}]:[]})
 return {...state,lootItems,altarSlots:[...slots,{id,qty}],...(slots.length===ALTAR_SLOTS-1?{demonAwakened:true,demonEquipped:false,challengeGeneration:null}:{})}
}
export function buyFridge(state){if(!canMeetOldWoman(state)||state.secretRoute!=='open'||state.fridge||state.gold<FRIDGE_COST)return state;return {...state,fridge:true,gold:state.gold-FRIDGE_COST}}

export function equipDemon(state){
 if(!canUseAltar(state)||state.demonEquipped||(state.altarSlots||[]).length!==ALTAR_SLOTS)return state;
 return {...state,demonAwakened:true,demonEquipped:true,challengeGeneration:Math.ceil(state.day/BOSS_INTERVAL)};
}
