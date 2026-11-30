import React from 'react'
import {CharacterArt} from './extras'

const grades={1:['#c4ccd6','#748599','#eff3fa','#9c794c'],2:['#dce4ec','#7b91a8','#ffffff','#96aabd'],3:['#9aa9dd','#515c9c','#d1d9ff','#9a83d5'],4:['#a995c7','#60436f','#e4cfff','#d4a763'],5:['#f0cf79','#a98340','#fff2c0','#eee3b0'],6:['#df9e69','#8b4b4d','#ffe0a6','#efc967']}
const elements={ice:['#79d9f4','#347ca4','#e2fbff'],fire:['#f48b48','#ad3b35','#fff0a0'],lightning:['#f6de58','#a98a29','#fffac9']}
export function gearPalette(item={}){const g=grades[item.tier]||grades[1],e=elements[item.element];return {metal:e?.[0]||g[0],shade:e?.[1]||g[1],light:e?.[2]||g[2],trim:g[3]}}
export function battleLoadout(h,items,equipment){
 const find=id=>items.find(x=>x.id===id);
 const primary=find(h.gearId)||(h.gear?{icon:h.gear,element:h.element,tier:1}:null);
 if(h.merchant){const weapon=find(equipment?.weapon),armor=find(equipment?.armor),shield=find(equipment?.shield);return {armor,shield,held:weapon||(!armor&&!shield?primary:null)}}
 return {armor:primary?.icon==='icon-armor'?primary:null,shield:primary?.icon==='icon-shield'?primary:null,held:['icon-armor','icon-shield'].includes(primary?.icon)?null:primary};
}
// Original 32x48 character pixels stay intact; armor is drawn over the torso, not held in a hand.
export function ArmoredSprite({src,name,armor,merchant=false}){const {metal,shade,light,trim}=gearPalette(armor);return <svg className="combat-armored-sprite" viewBox="0 0 32 48" role="img" aria-label={name+' · '+(armor.name||'갑옷 착용')} data-armor={armor.id||armor.icon} data-element={armor.element||'none'} shapeRendering="crispEdges"><image href={src} width="32" height="48" style={{imageRendering:'pixelated'}}/>{merchant?<g stroke="#302c35" strokeWidth="1"><path d="M12 27H23L25 30V36L22 38H12V34H10V29Z" fill={metal}/><path d="M12 28H16V35H11V30Z" fill={shade}/><path d="M17 28H23V32H17Z" fill={light} stroke="none"/><path d="M16 36H23V38H16Z" fill={trim} stroke="none"/></g>:<g stroke="#302c35" strokeWidth="1"><path d="M7 27H12L14 29H18L20 27H25V34H22V40H10V34H7Z" fill={metal}/><path d="M7 27H12V33H7ZM20 27H25V33H20Z" fill={shade}/><path d="M12 29H20V32H12Z" fill={light} stroke="none"/><path d="M11 36H21V38H11Z" fill={trim} stroke="none"/><path d="M15 32H17V36H15Z" fill={shade} stroke="none"/></g>}{armor.tier>=4&&<path d={merchant?'M16 29H20V31H18V34H16Z':'M16 31L19 34L16 37L13 34Z'} fill={trim}/>}</svg>}
export function BattleModel({item,designs,shield=false}){
 const {metal,shade,light,trim}=gearPalette(item),tier=item.tier||1,icon=item.icon;
 const custom=designs?.[item.id];
 if(custom)return <span className={'battle-custom-model element-'+(item.element||'none')} data-model={icon} data-element={item.element||'none'} style={{'--gear-glow':item.element?metal:'transparent'}}><CharacterArt pixels={custom}/></span>;
 return <svg className="battle-gear-model" viewBox="0 0 32 32" shapeRendering="crispEdges" role="img" aria-label={item.name||icon} data-model={icon} data-element={item.element||'none'} data-tier={tier}>
 <g stroke="#332b38" strokeWidth="1" strokeLinejoin="miter">
 {icon==='icon-sword'&&<><path d="M26 2H30V7L12 25L7 20Z" fill={metal}/><path d="M27 4L10 21L12 23L28 6Z" fill={light} stroke="none"/><path d="M5 18L15 28L18 25L8 15Z" fill={trim}/><path d="M9 24L3 30L0 27L6 21Z" fill="#8c6440"/>{tier>=4&&<path d="M24 5L25 12L15 18L20 9Z" fill={shade}/>}</>}
 {icon==='icon-shield'&&<><path d="M4 3H28V18L16 30L4 18Z" fill={trim}/><path d="M7 6H25V17L16 26L7 17Z" fill={metal}/><path d="M14 8H18V13H23V17H18V23H14V17H9V13H14Z" fill={light} stroke="none"/>{tier>=4&&<path d="M16 4L21 8L16 12L11 8Z" fill={shade}/>}</>}
 {icon==='icon-staff'&&<><path d="M5 30L2 27L20 8L23 11Z" fill="#94673e"/><path d="M18 2H28V6H31V13L25 17L17 13L14 8Z" fill={trim}/><path d="M21 3H26L29 8L25 13H20L17 8Z" fill={metal}/><path d="M21 5H25V8H21Z" fill={light} stroke="none"/></>}
 {icon==='icon-book'&&<><path d="M2 6L14 8L16 6L18 8L30 6V25L18 28L16 26L14 28L2 25Z" fill={shade}/><path d="M4 8L14 10V25L4 22Z M18 10L28 8V22L18 25Z" fill={metal}/><path d="M7 12L12 13M7 16L12 17M20 13L25 12M20 17L25 16" stroke={light} strokeWidth="2"/></>}
 {icon==='icon-shuriken'&&<><path d="M16 1L20 11L31 16L20 20L16 31L12 20L1 16L12 12Z" fill={metal}/><path d="M16 5V14L5 16L14 18L16 27V18L27 16L18 14Z" fill={light} stroke="none"/><rect x="14" y="14" width="4" height="4" fill={shade}/></>}
 {icon==='icon-talisman'&&<><path d="M9 2H24V25L19 30L9 25Z" fill={metal}/><path d="M12 5H21V23H12Z" fill={light}/><path d="M16 8V21M13 12H20M13 17H20" stroke={shade} strokeWidth="2"/><path d="M9 2H24V5H9Z" fill={trim}/></>}
 {icon==='icon-banana'&&<path d='M6 5H10V12L16 21H22L27 15H30V22L23 29H13L5 21L2 10Z' fill='#f5d455' stroke='#9b7437'/>}{icon==='icon-mace'&&<><path d="M4 30L1 27L19 9L23 13Z" fill="#896343"/><path d="M16 4L20 1L23 4L29 2L28 8L32 12L27 15L28 21L22 19L18 22L15 17L10 16L12 11L10 6Z" fill={metal}/><path d="M17 7H25V13H17Z" fill={light}/><path d="M19 14H26V17H19Z" fill={shade}/></>}
 </g></svg>
}
