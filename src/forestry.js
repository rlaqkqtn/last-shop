import {axeLevels,tools,repairPerPoint,regrowDays} from './forestConfig.js'
import {lootNames} from './loot.js'

export function toolInfo(s,key){
  const w=s.world64||{}, raw=w.toolStats?.[key]
  const level=key==='axe' && Number.isInteger(raw?.level) && axeLevels[raw.level]?raw.level:0
  const max=axeLevels[level].max
  const durability=Number.isInteger(raw?.durability)?Math.max(0,Math.min(max,raw.durability)):max
  return {owned:Array.isArray(w.forestTools)&&w.forestTools.includes(key),level,max,durability,
    equipped:w.activeTool===key,repair:(max-durability)*repairPerPoint}
}
export function toolError(s,key){
  const t=toolInfo(s,key)
  if(!t.owned)return key==='axe'?'나무를 베려면 도끼가 필요하다.':'나무를 베려면 톱이 필요하다.'
  if(!t.equipped)return key==='axe'?'도끼를 착용해야 한다.':'톱을 착용해야 한다.'
  if(t.durability<=0)return tools[key].name+'의 내구도가 부족하다.'
  return ''
}
const patch=(s,delta)=>({...s,world64:{...s.world64,...delta}})
function writeTool(s,key,level,durability){
  return patch(s,{toolStats:{...s.world64?.toolStats,[key]:{level,durability}}})
}
export function manageTool(s,key,action,expectedLevel){
  if(s.ended||!Object.hasOwn(tools,key))return s
  const w=s.world64||{}, t=toolInfo(s,key)
  if(action==='order'){
    if(t.owned||!(s.gold>=tools[key].cost))return s
    return patch({...s,gold:s.gold-tools[key].cost},{forestTools:[...(w.forestTools||[]),key]})
  }
  if(!t.owned)return s
  if(action==='equip')return patch(s,{activeTool:t.equipped?null:key})
  if(action==='repair')return t.repair&&s.gold>=t.repair?
    writeTool({...s,gold:s.gold-t.repair},key,t.level,t.max):s
  const next=axeLevels[t.level+1]
  if(key!=='axe'||!next||t.level!==expectedLevel)return s
  let paid
  if(action==='gold'&&s.gold>=next.gold)paid={...s,gold:s.gold-next.gold}
  if(action==='loot'&&next.loot){
    let need=next.loot
    const lootItems=(s.lootItems||[]).flatMap(item=>{
      if(!need||!Object.hasOwn(lootNames,item.id))return [item]
      const n=Math.min(need,item.qty)
      need-=n
      return n===item.qty?[]:[{...item,qty:item.qty-n}]
    })
    if(!need)paid={...s,lootItems}
  }
  return paid?writeTool(paid,key,t.level+1,t.durability+next.max-t.max):s
}
export function markCut(s,tree,key){
  if(s.ended||toolError(s,key))return s
  const {level,durability}=toolInfo(s,key)
  const {id,x,y}=tree
  return patch(writeTool({...s,wood:(s.wood||0)+1},key,level,durability-1),{felled:{...s.world64.felled,[id]:{id,x,y,day:s.day}}})
}
export function stump(s,id){
  const cut=s.world64?.felled?.[id]
  return cut===true || (!!cut && s.day-cut.day<regrowDays)
}
export function migrateForest(w,day,trees){
  if(!w?.felled)return w
  const felled={...w.felled}
  for(const tree of trees)if(felled[tree.id]===true){
    const {id,x,y}=tree
    felled[id]={id,x,y,day}
  }
  return {...w,felled}
}
