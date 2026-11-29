// Coordinates are shared by rendering, collision and interaction detection.
export const stallPositions=[{x:68,y:170},{x:180,y:170},{x:68,y:46},{x:180,y:46}]
export const officialBoards=[{x:308,y:46,w:90,h:54,action:'board',label:'마왕 게시판',sub:'오늘 공략 정보'},{x:412,y:46,w:90,h:54,action:'elements',label:'속성 상성표',sub:'내일 추천 속성'}]
export const relocationDesk={x:368,y:170,w:128,h:68,action:'office'}
const fixtures=[...stallPositions.map((p,index)=>({...p,w:96,h:58,action:'market',index})),...officialBoards,relocationDesk]
export function officialBlocked(x,y){return fixtures.some(f=>Math.abs(x-f.x)<=f.w/2+4&&y>=f.y-4&&y<=f.y+f.h+4)}
export function officialTarget(x,y){return fixtures.find(f=>Math.abs(x-f.x)<f.w/2&&y>f.y+f.h+4&&y<=f.y+f.h+36)||null}
