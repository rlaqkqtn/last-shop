import {terrainAt,width,height} from './terrain67.js'
import map from '../handoff/WORLD_MAP.json' with {type:'json'}

export const tile=24
// Tile centres of the numbered beige districts. The two forest landmarks are provisional.
export const centres={
  central:[128,128],home:[84,187],move1:[80,93],move2:[190,113],banana:[223,82],carrot:[155,41],
  kingdom:[26,21],pig:[30,133],castle:[233,168],apple:[202,229],
  witch:[124,238],tree:[225,40]
}
export const toField=([x,y])=>[(x+.5)*tile,(y+.5)*tile]
export const fieldTerrain=([x,y])=>terrainAt(Math.floor(x/tile),Math.floor(y/tile))
export const terrainPaths={}
const clearance=new Uint16Array(width*height).fill(1000)
for(const [y,l,r,kind] of map.terrain_runs){
  terrainPaths[kind]=(terrainPaths[kind]||'')+'M'+l+' '+y+'h'+(r-l+1)+'v1H'+l+'Z'
  if(kind==='물'||kind==='절벽')clearance.fill(0,y*width+l,y*width+r+1)
}
// Distance in tiles to water or cliff, used to keep buildings away from shore.
for(const step of [1,-1]){
  for(let i=step===1?0:clearance.length-1;i>=0&&i<clearance.length;i+=step){
    const x=i%width
    for(const j of [i-step,i-step*width,i-step*width-1,i-step*width+1]){
      if(Math.abs(j%width-x)<=1 && clearance[j]<clearance[i])clearance[i]=clearance[j]+1
    }
  }
}
export const shoreDistance=([x,y])=>tile*(clearance[Math.floor(y/tile)*width+Math.floor(x/tile)]??0)
export function terrainBlocked([x,y],r){
  if(shoreDistance([x,y])>r+tile)return false
  for(const dx of [-r,0,r])for(const dy of [-r,0,r]){
    const t=fieldTerrain([x+dx,y+dy])
    if(!t||t==='물'||t==='절벽')return true
  }
  return false
}
