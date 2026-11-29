export const DESIGN_KEY='lastshop_design_library_v1'
export const HOTBAR_SIZE=8
export const validPixels=p=>Array.isArray(p)&&p.length===256&&p.every(c=>c==='transparent'||typeof c==='string'&&/^#[0-9a-f]{6}$/i.test(c))
export const cleanDesigns=d=>Object.fromEntries(Object.entries(d||{}).filter(([id,p])=>/^\d+$/.test(id)&&validPixels(p)))
export function normalizeLibrary(raw={}){return {designs:cleanDesigns(raw?.designs),slots:Array.from({length:HOTBAR_SIZE},(_,i)=>{const p=raw?.slots?.[i];return validPixels(p?.pixels)?{name:String(p.name||'디자인').slice(0,40),pixels:[...p.pixels]}:null})}}
export function readLibrary(){try{return normalizeLibrary(JSON.parse(localStorage.getItem(DESIGN_KEY)))}catch{return normalizeLibrary()}}
export function writeLibrary(lib){try{localStorage.setItem(DESIGN_KEY,JSON.stringify(lib));return true}catch{return false}}
export function saveSlot(lib,i,name,pixels){if(!Number.isInteger(i)||i<0||i>=HOTBAR_SIZE||!validPixels(pixels))return lib;return {...lib,slots:lib.slots.map((p,j)=>j===i?{name,pixels:[...pixels]}:p)}}
export function clearSlot(lib,i){return {...lib,slots:lib.slots.map((p,j)=>i===j?null:p)}}
