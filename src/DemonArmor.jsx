import React from 'react'
export const armorParts=['팔','다리','몸','머리','날개','검']
// Layers appear in the same order as altar offerings; no missing image assets.
export function DemonArmor({count=6,className='',style,dir='front'}){
 const n=Math.max(0,Math.min(6,count));const back=dir==='back';const side=dir==='side';
 return <svg viewBox="0 0 96 96" className={className} style={style} shapeRendering="crispEdges" role="img" aria-label={`마왕 장비 ${n}/6`}>
 <ellipse cx="47" cy="89" rx="27" ry="4" fill="#130f1a" opacity=".7"/>
 {n>=5&&<g stroke="#24192e" strokeWidth="2"><path d="M36 43L25 25L4 12L9 39L3 57L18 48L22 70L36 54Z" fill="#70446f"/><path d="M60 43L71 25L92 12L87 39L93 57L78 48L74 70L60 54Z" fill="#70446f"/><path d="M9 21L25 35L30 52L18 42L9 49Z M87 21L71 35L66 52L78 42L87 49Z" fill="#a56291" stroke="none"/></g>}
 <g stroke="#2b202b" strokeWidth="2"><path d="M36 25H60V48H36Z" fill="#d3a481"/><path d="M34 25V18H42V14H58V18H62V30H55V24H45V30H34Z" fill="#704a38"/><path d="M36 46H60V69H36Z" fill="#607553"/><path d="M26 47H36V65H26Z M60 47H70V65H60Z" fill="#d3a481"/><path d="M36 67H46V86H33V81H36Z M50 67H60V81H63V86H50Z" fill="#5f4840"/></g>
 {!back&&<path d={side?'M54 32H58V37H54Z':'M41 32H44V36H41Z M52 32H55V36H52Z'} fill="#39262c"/>}
 {n>=1&&<g stroke="#251a2c" strokeWidth="2"><path d="M25 42H35V48H39V54H33V67H25V72H20V59H24Z M61 42H71V48H75V59H78V72H70V67H62V54H57V48H61Z" fill="#51445e"/><path d="M25 45H32V49H25Z M64 45H71V49H64Z M22 62H31V67H22Z M65 62H74V67H65Z" fill="#ba94be" stroke="none"/></g>}
 {n>=2&&<g stroke="#251a2c" strokeWidth="2"><path d="M35 65H47V82H45V90H29V84H33Z M49 65H61L63 84H67V90H51V82H49Z" fill="#51445e"/><path d="M36 68H44V78H36Z M52 68H60V78H52Z" fill="#a68ab5" stroke="none"/><path d="M31 85H44 M52 85H65" stroke="#bd9c65"/></g>}
 {n>=3&&<g stroke="#251a2c" strokeWidth="2"><path d="M35 42L48 48L61 42L64 53L58 69H38L32 53Z" fill="#766080"/><path d="M38 48L48 54L58 48V56L48 64L38 56Z" fill="#b096bd" stroke="none"/><path d="M48 52L53 58L48 64L43 58Z" fill="#e69bdb" stroke="none"/><path d="M36 65H60V71H36Z" fill="#b18b61"/></g>}
 {n>=4&&<g stroke="#24192b" strokeWidth="2"><path d="M33 23L24 6L32 9L41 19H55L64 9L72 6L63 23V41L56 48H40L33 41Z" fill="#61516d"/><path d="M36 22H60V28H36Z" fill="#c6a26c" stroke="none"/><path d="M39 16L43 10L48 16L53 10L57 16V22H39Z" fill="#e0bf78"/>{!back&&<><path d="M37 31H59V39H37Z" fill="#251a2c" stroke="none"/><path d={side?'M52 33H57V37H52Z':'M40 33H46V37H40Z M50 33H56V37H50Z'} fill="#f19edb" stroke="none"/></>}</g>}
 {n>=6&&<g stroke="#2c1f36" strokeWidth="2"><path d="M72 63L84 24L91 15L93 27L82 67Z" fill="#a6b9e2"/><path d="M84 28L90 21L77 64H73Z" fill="#f1dcfc" stroke="none"/><path d="M68 61L86 68L83 73L66 66Z" fill="#c9a56a"/><path d="M73 68L78 70L73 82L68 80Z" fill="#865a54"/></g>}
 </svg>
}
