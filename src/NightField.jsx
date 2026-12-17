import {buildings,villageSigns,VIEW_W,VIEW_H} from './field65.js'
const lamps=villageSigns.map(g=>({x:g.x+16,y:g.y-9}))
export function StreetLights({visible,night}){
  return lamps.filter(p=>visible(p.x,p.y)).map(({x,y},i)=><g key={i} transform={'translate('+x+' '+y+')'} shapeRendering="crispEdges">
    <path d="M0 0V-46" stroke="#42323a" strokeWidth="5"/>
    <path d="M-8-43V-61H8V-43Z" fill={night?'#ffdd89':'#bc9971'} stroke="#402e2d" strokeWidth="3"/>
    <path d="M-11-61L0-71L11-61Z" fill="#553638"/>
  </g>)
}
export function NightField({cx,cy,visible,city}){
  const lights=city?[[300,3590],[420,3590]]:[
    ...lamps.filter(p=>visible(p.x,p.y)).map(p=>[p.x,p.y-52]),
    ...buildings.filter(b=>visible(b.x,b.y)).flatMap(b=>[-1,1].map(k=>[b.x+k*b.w*.27,b.y+9]))]
  return <g pointerEvents="none">
    <defs>
      <radialGradient id="night-lamp"><stop stopColor="#ffda87" stopOpacity=".5"/><stop offset="1" stopColor="#feb354" stopOpacity="0"/></radialGradient>
      <radialGradient id="lamp-cut"><stop stopColor="black"/><stop offset="1" stopColor="white"/></radialGradient>
      <mask id="blue-hour" maskUnits="userSpaceOnUse" x={cx-2} y={cy-2} width={VIEW_W+4} height={VIEW_H+4}>
        <rect x={cx-2} y={cy-2} width={VIEW_W+4} height={VIEW_H+4} fill="white"/>
        {lights.map(([x,y],i)=><circle key={i} cx={x} cy={y} r="91" fill="url(#lamp-cut)"/>)}
      </mask>
    </defs>
    <rect x={cx-2} y={cy-2} width={VIEW_W+4} height={VIEW_H+4} mask="url(#blue-hour)" fill="#071641" opacity=".58"/>
    {lights.map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="82" fill="url(#night-lamp)"/>
      <rect x={x-5} y={y-6} width="10" height="12" fill="#fff1ae" stroke="#a26b36" strokeWidth="2"/></g>)}
  </g>
}

export function InteriorLights(){
  return <g className="interior-lights" pointerEvents="none">
    <defs>
      <radialGradient id="indoors"><stop stopColor="#ffe199" stopOpacity=".38"/><stop offset="1" stopColor="#ffe199" stopOpacity="0"/></radialGradient>
    </defs>
    <rect width="100%" height="100%" fill="#081849" opacity=".4"/>
    {['19%','81%'].map(x=><g key={x}>
      <circle cx={x} cy="24%" r="18%" fill="url(#indoors)"/>
      <circle cx={x} cy="24%" r="6" fill="#fff4bf"/>
    </g>)}
  </g>
}
