import {useState} from 'react'
import {axeLevels,tools} from './forestConfig.js'
import {manageTool,toolInfo} from './forestry.js'

export default function ToolBench({state,setData,forge=false}){
  const [confirm,setConfirm]=useState(null)
  return <section className="frame"><h3>벌목 도구</h3>
    {Object.entries(tools).map(([key,{name,cost}])=>{
      const t=toolInfo(state,key)
      const next=key==='axe'&&axeLevels[t.level+1]
      const act=action=>setData(s=>manageTool(s,key,action,t.level))
      return <div key={key}><b>{name} {t.owned?'+'+t.level+' · 내구도 '+t.durability+'/'+t.max:'미보유'}</b>
        {!t.owned ? forge?<button disabled={state.gold<cost} onClick={()=>act('order')}>직접 주문 · {cost} G</button>:<small> 창고 모루에서 주문</small>:
          <><button onClick={()=>act('equip')}>{t.equipped?'착용 해제':'착용'}</button>
            {forge&&<button disabled={!t.repair||state.gold<t.repair} onClick={()=>act('repair')}>수리 · {t.repair} G</button>}
            {forge&&next&&<div><p>최대 내구도 {t.max} → {next.max} · 강화 후 {t.durability+next.max-t.max}/{next.max}</p>
              {['gold','loot'].filter(a=>next[a]).map(a=><button key={a} disabled={manageTool(state,key,a,t.level)===state}
                onClick={()=>setConfirm({a,level:t.level})}>{a==='gold'?next.gold+' G':'마왕 전리품 '+next.loot+'개'}로 강화</button>)}
              {confirm?.level===t.level&&<div role="alert"><p>{confirm.a==='gold'?next.gold+' G':'마왕 전리품 '+next.loot+'개'}를 사용해 +{t.level+1}로 강화할까요?</p>
                <button onClick={()=>{act(confirm.a);setConfirm(null)}}>강화 확인</button><button onClick={()=>setConfirm(null)}>취소</button></div>}
            </div>}</>}
      </div>
    })}
  </section>
}
