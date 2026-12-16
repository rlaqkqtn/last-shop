import {useState} from 'react'
import {furniture,layoutOrder,swapFurniture,defaultOrder} from './layout67.js'

export function LayoutEditor({value,onSave,onClose}){
  const [order,setOrder]=useState(()=>layoutOrder(value))
  const [selected,select]=useState(null)
  function choose(key){
    if(!selected){select(key);return}
    setOrder(swapFurniture(order,selected,key))
    select(null)
  }
  return <section className="layout67">
    <h3>상점 배치</h3>
    <p>{selected?furniture[selected]+'와 자리를 바꿀 가구를 선택하세요.':'뒤쪽 벽의 가구 두 개를 선택하면 서로 자리가 바뀝니다.'}</p>
    <div className="layout67-room">
      <div>{order.map(key=><button key={key} type="button" aria-pressed={key===selected}
        style={{flex:key==='board'?1:3}} onClick={()=>choose(key)}>{furniture[key]}</button>)}</div>
      <p>← 창고</p><strong>거래 카운터</strong><small>출입구 ↓</small>
    </div>
    <button onClick={()=>{setOrder(defaultOrder);select(null)}}>기본 배치</button>
    <button onClick={onClose}>취소</button>
    <button onClick={()=>{onSave(order);onClose()}}>배치 저장</button>
  </section>
}
