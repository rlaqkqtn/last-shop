function Post({x,y,palette}) {
  return <g transform={`translate(${x} ${y})`}>
    <path fill="#39291f" d="M-6 3V-27H-4V-31H4V-27H6V3Z"/>
    <path fill="#925733" d="M-4 0V-26H4V0Z"/>
    <path fill="#d59a56" d="M-4-25H-1V-3H-4Z"/>
    <path fill={palette.roof} d="M-5-23V-27H-3V-29H3V-27H5V-23Z"/>
    <path fill={palette.trim} d="M-5-24H5V-21H-5ZM-2-16H1V-13H-2Z"/>
    <path fill="#625346" d="M-6 1V-5H6V1Z"/>
    <path fill="#baa988" d="M-6-5H6V-3H-6Z"/>
  </g>
}

export function FenceSpan({x,y,dx,dy,end,palette}) {
  const rail = dx ? 'M0 -15H'+dx+' M0 -6H'+dx : 'M0 -15v'+dy+' M0 -6v'+dy
  return <g transform={`translate(${x} ${y})`} shapeRendering="crispEdges">
    <path d={dx?'M0 2H'+dx:'M0 2v'+dy} stroke="#302519" opacity=".32" strokeWidth="9"/>
    <path d={rail} stroke="#412c22" strokeWidth="8"/>
    <path d={rail} stroke="#a56839" strokeWidth="5"/>
    <path d={rail} transform="translate(-1 -2)" stroke="#edba77" strokeWidth="2"/>
    <Post x={0} y={0} palette={palette}/>
    {end && <Post x={dx} y={dy} palette={palette}/>}
  </g>
}

export function VillageSign({sign,label,palette,locked}) {
  const text = label + ' ' + (locked ? '잠김' : sign.direction)
  const w = 14 + text.length * 10
  return <g transform={`translate(${sign.x} ${sign.y})`} aria-label={text}>
    <g shapeRendering="crispEdges">
      <path d="M-12 0V-5H-7V-11H7V-5H12V0Z" fill="#504532"/>
      <rect x="-5" y="-44" width="10" height="45" fill="#402819"/>
      <rect x="-3" y="-41" width="4" height="40" fill="#c28b4b"/>
      <rect x={-w/2} y="-60" width={w} height="31" fill="#392319" stroke="#241a15" strokeWidth="3"/>
      <rect x={-w/2} y="-60" width={w} height="4" fill={locked?'#df7754':palette.trim}/>
      <rect x={-w/2} y="-32" width={w} height="3" fill="#ad7643"/>
      {[-1,1].map(i=><rect key={i} x={i*(w/2-6)-1} y="-46" width="3" height="3" fill="#eac788"/>)}
    </g>
    <text y="-39" textAnchor="middle" fontWeight="bold" fontSize="10" fill="#fff2cc">{text}</text>
  </g>
}

export function Sentry({post,locked,request}){
  return <g transform={'translate('+post.join(' ')+')'} shapeRendering="crispEdges">
    {request&&<text y="-60" textAnchor="middle" fontSize="16" fill="#ffdc74" stroke="#30233d" strokeWidth="3" paintOrder="stroke">{request}</text>}
    <ellipse rx="16" ry="5" fill="#342936" opacity=".32"/>
    <image href={import.meta.env.BASE_URL+'pixel/resident652-7-0-0.png'} x="-17" y="-48" width="34" height="48"/>
    <path d="M-16 0V-51" stroke="#553c24" strokeWidth="4"/>
    <path d="M-21-47L-16-60L-11-47Z" fill="#d7dcdf" stroke="#3a424d" strokeWidth="2"/>
    <path d="M-15-44H-2L-7-39L-2-35H-15Z" fill={locked?'#d65845':'#58b683'}/>
  </g>
}
