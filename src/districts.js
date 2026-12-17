import {isRest,restSeconds,world,changeWorld} from './world64.js'
export const districts=['home','move1','move2','central']
export const residential=id=>districts.includes(id)
export const closed=s=>!isRest(s.day)
export function guardLine(s){
  if(isRest(s.day))return restSeconds(s)>=300?'너무 늦게 돌아오지는 말라고!':'오늘은 몬스터들도 쉬는 날이야. 조심해서 다녀와!'
  return ['마을 밖은 위험해! 몬스터들이 많거든.','몬스터들도 주말에는 쉬니까 그때 나가는 걸 추천해.','몬스터들도 근무 시간이 있다고!'][(s.day-1)%3]
}
// A permanent divider between the two northern roads. Its east end meets the lake.
export const kingdomWalls=[[0,3040,527,3040],[822,2910,822,3040],[822,2910,896,2910],[896,1190,896,2910]]
export const wallAt=([x,y],r=8)=>kingdomWalls.some(([a,b,c,d])=>x>=a-r-5&&x<=c+r+5&&y>=b-r-5&&y<=d+r+5)
const names=[
['나리','다온','온유','누리','이든','보리','태오'],['루카','세나','아론','엘린','레오','마리','오웬','한스'],['루미','네로','비올','모라','카일','벨','라온','시온'],['별','빛','여울','하늘','다래','바다','모래','진']]
export function resident(area,n,i){
  const index=districts.indexOf(area)
  return {...n,area,id:area==='home'?n.id:area+'-'+n.id,job:n.name,
    name:names[index][i]+' · '+n.name,personality:['쾌활함','호기심','신중함'][(i+index)%3],
    sprite:index?'resident652-'+(i+index*3)%8+'-0-0':n.sprite}
}
export function rememberNPC(s,n){
  const w=world(s),prior=w.residents?.[n.id]||{}
  return changeWorld(s,{residents:{...w.residents,[n.id]:{...prior,area:n.area,name:n.name,sprite:n.sprite,
    personality:n.personality,job:n.job,visits:(prior.visits||0)+1,day:s.day,quest:n.role==='agent'&&w.home!=='home'?(n.area===w.home?'completed':'closed'):prior.quest||n.quest||'available'}}})
}
export function residentLine(s,n){
  if(n.area==='home'&&world(s).home!=='home')return '이사한 상점은 잘되시나요? 예전 이웃들이 기다렸어요. '+n.line
  return s.world64?.residents?.[n.id]?.visits?'또 오셨네요! '+n.line:n.line
}
