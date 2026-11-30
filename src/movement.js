import {leftVillage,sideRoom,sideBuildings,canVisitRoad} from './sideVillages.js'
import {serviceAt} from './world53.js'
import {cityBlocked} from './cityLife.js'
import {officialBlocked} from './officialLayout.js'
// Footprint collision and directional map portals, in unscaled world units.
export const rect=(x,y,l,t,r,b,pad=0)=>x>=l-pad&&x<=r+pad&&y>=t-pad&&y<=b+pad
export function blocked(room,x,y,c={}){
 const hit=(l,t,r,b)=>rect(x,y,l,t,r,b,4)
 if(room==='shop')return hit(44,132,356,157)||!c.night&&y>=132&&y<=157
 if(room==='town')return cityBlocked(room,c.townRegion||0,x,y)||x<30||x>690||(y>430&&Math.abs(x-360)>48)||((x-360)/78)**2+((y-245)/60)**2<1||hit(42,36,208,142)||hit(512,36,678,142)||hit(26,294,158,400)||hit(284,0,322,128)||hit(398,0,436,128)||hit(620,175,701,250)||(c.couple&&hit(510,310,674,410))
 if(room==='crossroads')return !(y>=178&&y<=244||Math.abs(x-240)<36&&(y<=211||c.fridge&&(c.oldTown||c.townRegion===1))||c.rearPath&&Math.abs(x-390)<23&&y<=211)
 if(room==='warehouse')return hit(8,120,62,147)||(c.phone&&hit(167,122,194,144))
 if(room==='official')return officialBlocked(x,y)
 if(room==='bazaar')return (c.dealers||[]).some(d=>hit(d.x-48,d.y,d.x+48,d.y+52))||hit(374,115,468,152)||hit(370,222,468,265)
 if(room==='secret')return hit(315,48,445,160)
 if(room==='deliveryYard')return hit(161,66,319,143)||x<30||x>450
 if(room==='facility')return hit(125,40,355,108)||hit(35,165,107,205)||hit(373,165,445,205);
 if(sideRoom(room))return hit(181,45,299,125)||sideBuildings.some(b=>hit(b.x,b.y,b.x+b.w,b.y+b.h));
 if(room==='pigVillage')return hit(181,45,299,125);
 if(room==='weddingHall')return hit(175,35,305,88)
 if(room==='castle'||room==='bananaCastle')return hit(181,45,299,125)
 if(room==='city')return cityBlocked(room,c.townRegion||0,x,y)
 return false
}
export function walk(room,p,dx,dy,pace,w,h,c={}){
 const minY=room==='town'||room==='crossroads'?95:c.large?95:room==='warehouse'?70:78
 const maxY=c.large?h-12:room==='warehouse'?197:c.night?268:128
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
 const factor=dx&&dy?Math.SQRT1_2:1
 let x=clamp(p.x+dx*pace*factor,16,w-16),y=clamp(p.y+dy*pace*factor,minY,maxY)
 if(blocked(room,x,p.y,c))x=p.x
 if(blocked(room,x,y,c))y=p.y
 return {x,y}
}
export function portalAt(room,p,c={}){
 const {x,y}=p,near=(a,d)=>Math.abs(x-a)<=d
 if(room==='shop'){if(c.night&&y>=260&&near(200,25))return ['town','down'];if(x<=25&&y>=108&&y<=128)return ['warehouse','left']}
 if(room==='warehouse'){if(y>=190&&near(150,23))return ['exit','down'];if(y>=182&&near(232,21))return ['deliveryEntry','down'];}
 if(room==='town'){if(c.atHome&&near(92,22)&&y>=405&&y<=420)return ['townExit','up'];if(near(360,35)&&y>=438&&canVisitRoad(c))return ['crossroads','down'];if(near(360,25)&&y<=104)return ['bazaar','up'];if(near(125,24)&&y>=147&&y<=160)return ['official','up'];if(c.wedding&&near(595,32)&&y>=147&&y<=168)return ['wedding','up']}
 if(room==='crossroads'){if(!c.endless&&c.oldTown&&c.rearPath&&near(390,20)&&y<=101)return ['castleRear','up'];if(near(240,25)&&y<=101)return ['roadBack','up'];if(canVisitRoad(c)&&y>=178&&y<=244&&x<=28&&(!c.endless||c.townRegion>=2))return [leftVillage(c.townRegion||0),'left'];if(!c.endless&&(c.oldTown||c.townRegion===1)&&y>=178&&y<=244&&x>=452)return ['castle','right'];if(c.fridge&&(c.oldTown||c.townRegion===1)&&near(240,25)&&y>=296)return ['city','down']}
 if((room==='town'||room==='city')&&serviceAt(room,c.townRegion||0,p)&&y<=serviceAt(room,c.townRegion||0,p).y+serviceAt(room,c.townRegion||0,p).h+13)return ['facilityEntry','up'];
 if(room==='official'&&near(240,28)&&y>=295)return ['officialExit','down']
 if(room==='bazaar'){if(near(240,28)&&y>=295&&c.night)return ['bazaarExit','down'];if(c.tunnel&&c.atHome&&x<=70&&y>=274)return ['tunnelReturn','down']}
 if(room==='secret'&&near(240,28)&&y>=295)return ['secretExit','down']
 if(room==='deliveryYard'){if(near(240,28)&&y>=295)return ['deliveryBack','down'];if(c.secretOpen&&x<=35&&y>=170&&y<=220)return ['secretEntry','left'];if(c.tunnel&&x>=438&&y>=260)return ['bazaarTunnel','right']}
 if(room==='weddingHall'&&near(240,28)&&y>=295)return ['weddingExit','down']
 if(['castle','bananaCastle','city','pigVillage','facility','robotVillage','mirrorVillage'].includes(room)&&near(240,28)&&y>=295)return [room==='facility'?'facilityBack':room==='city'?'cityBack':'castleBack','down']
 return null
}
export const directionHeld=(keys,dir)=>({up:['w','arrowup'],down:['s','arrowdown'],left:['a','arrowleft'],right:['d','arrowright']}[dir]||[]).some(k=>keys.has(k))
// Arcade-only magical barriers: clearly visible pulsing lanes with changing gaps.
export function castleFields(phase){return [173,219,260].flatMap((y,i)=>{const gap=[78,240,402][(Math.floor(phase/2)+i)%3];const half=45;return [{x:16,y:y-7,w:gap-half-16,h:14},{x:gap+half,y:y-7,w:464-gap-half,h:14}].filter(r=>r.w>0)})}
export const caughtByMagic=(x,y,phase)=>castleFields(phase).some(r=>rect(x,y,r.x,r.y,r.x+r.w,r.y+r.h,2))
