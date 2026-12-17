import {plans,craft,restoreUsed,repairFee} from './workshop.js'
export function Workshop({state:s,setData}){
 return <section className="frame"><h3>기본 수리 · 제작</h3>
 {(s.usedItems||[]).filter(x=>x.type==='equipment').map(x=><button key={x.uid} disabled={restoreUsed(s,x.uid)===s} onClick={()=>setData(v=>restoreUsed(v,x.uid))}>{x.name} 수리 {repairFee(x)} G</button>)}
 <p>목재 {s.wood||0} · 철 {s.iron||0} · 몬스터와 거래해 레시피를 모으세요.</p>
 {['wood','iron'].map(k=><button key={k} disabled={s.gold<30} onClick={()=>setData(v=>v.gold<30?v:{...v,gold:v.gold-30,[k]:(v[k]||0)+1})}>{k==='wood'?'목재':'철'} 1개 30 G</button>)}
 {plans.filter(([id])=>s.recipes?.includes(id)).map(([id,name,w,i])=><button key={id} disabled={craft(s,id)===s} onClick={()=>setData(v=>craft(v,id))}>{name} 제작 · 목재 {w} 철 {i}</button>)}
 {s.boat&&<p>탐험선 완성 · 왕국 북쪽 해안으로 가세요.</p>}</section>
}
