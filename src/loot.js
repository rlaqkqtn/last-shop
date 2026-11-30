export const LOOT_AGE_LIMIT=3
export const lootNames={horn:'마왕의 뿔',gem:'화염 결정',coin:'고대 금화',cloth:'어둠 망토 조각',orb:'마력의 구슬',scale:'마왕의 비늘',seal:'심연의 인장',crystal:'검은 수정',crown:'마왕의 왕관 조각'}
export function preference(day,seed=0){const ids=Object.keys(lootNames);return ids[((Math.floor(seed)%ids.length+day-1)%ids.length+ids.length)%ids.length]}
export function normalizeLoot(items,day){return (items||[]).filter(x=>x&&(x.id==='trash'||Object.hasOwn(lootNames,x.id))&&Number.isFinite(x.value)&&x.value>=0&&Number.isSafeInteger(x.qty??1)&&(x.qty??1)>0).map(x=>({...x,name:x.id==='trash'?'썩은 전리품':lootNames[x.id],value:x.id==='trash'?10:x.value,qty:x.qty??1,acquiredDay:Number.isInteger(x.acquiredDay)?x.acquiredDay:day,checked:!!x.checked}))}
export function ageLoot(items,day,rng=Math.random){return items.flatMap(x=>{if(x.lastChecked===day||x.id==='trash'||day-x.acquiredDay<LOOT_AGE_LIMIT)return [x];let rotten=0;for(let i=0;i<x.qty;i++)if(rng()<Math.min(1,.30+.05*(day-x.acquiredDay-3)))rotten++;return [...(x.qty>rotten?[{...x,qty:x.qty-rotten,checked:true,lastChecked:day}]:[]),...(rotten?[{...x,id:'trash',name:'썩은 전리품',value:10,qty:rotten,checked:true,lastChecked:day}]:[])]})}
export function dealerPrice(x,day,seed,level=0){return x.id==='trash'?10:Math.floor(x.value*(1+level*.04)*(x.id===preference(day,seed)?1.3:1))}
export const lootCount=items=>items.reduce((n,x)=>n+x.qty,0)

export function groupLoot(items=[]){const m=new Map();for(const x of items){const v=m.get(x.id);if(v){v.valueTotal+=x.value*x.qty;v.qty+=x.qty;v.acquiredDay=Math.min(v.acquiredDay,x.acquiredDay);v.value=Math.floor(v.valueTotal/v.qty)}else m.set(x.id,{...x,valueTotal:x.value*x.qty})}return [...m.values()]}
