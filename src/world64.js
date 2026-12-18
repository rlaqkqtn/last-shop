// Story expansion. Original region grades and saves remain separate from world locations.
export const PLACES={central:{name:'중앙 자유시',x:5,y:5,side:'neutral',icon:'🏪'},kingdom:{name:'왕국',x:0,y:9,side:'kingdom',icon:'🏰'},pig:{name:'돼지 마을',x:0,y:5,side:'kingdom',icon:'🐷'},city:{name:'신도시 (미래)',x:0,y:0,side:'neutral',icon:'🏙'},carrot:{name:'당근 마을',x:3,y:8,side:'kingdom',icon:'🥕'},banana:{name:'바나나 마을',x:6,y:7,side:'demon',icon:'🍌'},move1:{name:'이사 1',x:3,y:4,side:'kingdom',icon:'🏪'},move2:{name:'이사 2',x:8,y:6,side:'demon',icon:'🏪'},home:{name:'초기 상점',x:5,y:2,side:'neutral',icon:'🏠'},apple:{name:'사과 마을',x:7,y:1,side:'demon',icon:'🍎'},castle:{name:'마왕성',x:10,y:2,side:'demon',icon:'🏰'},tree:{name:'세계수',x:9,y:4,side:'demon',icon:'🌳'},witch:{name:'노파의 숲',x:3,y:1,side:'neutral',icon:'🌲'}};
export const EDGES=[
 ['kingdom','pig','road'],['kingdom','carrot','road'],['pig','move1','road'],['carrot','move1','road'],['move1','home','road'],['carrot','banana','road'],['banana','move2','road'],['move1','banana','road'],['move2','tree','road'],['tree','apple','road'],['apple','castle','road'],['tree','castle','road'],
 ['pig','carrot','shortcut','boulder'],['home','move1','shortcut','forest'],['home','move2','shortcut','rune'],['home','witch','road'],['home','tree','broken'],['pig','apple','old'],['pig','city','portal'],['apple','city','portal'],['witch','city','portal'],['tree','castle','magic'],['home','central','road'],['central','move1','road'],['central','move2','road']
].map(([a,b,type,gate],i)=>({id:i,a,b,type,gate}));
export const WEEK=['월','화','수','목','금','토','일'];
import {weekIndex,isRest} from './calendar.js'
export {weekIndex,isRest}
export const newWorld=()=>({home:'home',location:'home',forestTools:[],exploring:false,mapPos:null,restElapsed:0,lateDay:null,faction:'neutral',pledged:false,kingDeclined:false,choice:null,forge:null,flags:{},heroSales:0,monsterSales:0,nightDay:0,nightArrivals:0,nightClosed:0,war:null,log:[]});
export const world=s=>({...newWorld(),...s.world64,flags:{...s.world64?.flags},log:s.world64?.log||[]});
export const changeWorld=(s,delta)=>({...s,world64:{...world(s),...delta}});
export function flag(s,k,message){const w=world(s);return changeWorld(s,{flags:{...w.flags,[k]:true},log:message?[...w.log,message].slice(-60):w.log})}
export const has=(s,k)=>!!world(s).flags[k];
export const equipped=s=>s.items?.find(x=>x.id===s.equipment?.weapon);
export const hasPass=s=>s.day>=22&&s.items?.some(x=>x.icon==='icon-ticket'&&x.stock>0);
export const gateTool=(s,gate)=>gate==='forest'?['icon-sword','icon-mace'].includes(equipped(s)?.icon):gate==='rune'?['icon-staff','icon-book','icon-talisman'].includes(equipped(s)?.icon):gate==='boulder'?equipped(s)?.icon==='icon-mace':false;
export function edgeOpen(s,e){if(e.type==='broken')return false;if(e.type==='old')return has(s,'oldRoad');if(e.type==='portal')return (e.a==='witch'||e.b==='witch')&&has(s,'portal');if(e.type==='magic')return has(s,'magicRoad');if(e.gate)return has(s,e.gate);return true;}
export function edgeFrom(s,to){const at=world(s).location;return EDGES.filter(e=>e.a===at&&e.b===to||e.b===at&&e.a===to)}
export function reachable(s,to){return edgeFrom(s,to).some(e=>edgeOpen(s,e))}
export function travel(s,to){return reachable(s,to)?changeWorld(s,{location:to}):s}
export const isLateDay=s=>world(s).lateDay===s.day;
export const NIGHT_SECONDS=240, REST_END=300+NIGHT_SECONDS
export const isNight=s=>!s.endless&&isRest(s.day)?restSeconds(s)>=300:!!s.dayResult&&!s.pendingOffers?.length
export const workSeconds=s=>s.nightClock?.day===s.day?Math.max(0,Math.min(NIGHT_SECONDS,s.nightClock.elapsed||0)):0
export function workTick(s,day){
  if(!s||s.day!==day||s.ended||s.tutorial||(!s.endless&&isRest(day))||!isNight(s)||workSeconds(s)>=NIGHT_SECONDS)return s
  return {...s,nightClock:{day,elapsed:workSeconds(s)+1}}
}
export const restSeconds=s=>Math.max(0,Math.min(REST_END,Math.floor(Number(world(s).restElapsed)||0)));
export const canExplore=s=>s.day<30&&isRest(s.day);
export const canPurchase=s=>!!s.dayResult&&!s.pendingOffers?.length&&(!nightWanted(s)||world(s).nightClosed===s.day)&&!isLateDay(s);
export const nightShouldStart=s=>!!s.dayResult&&!isLateDay(s)&&!s.pendingOffers?.length&&nightDue(s)&&!nightOpen(s);
export const nightShouldClose=(s,n)=>nightOpen(s)&&world(s).nightArrivals>=3&&n===0;
export const factionBalance=s=>world(s).faction==='kingdom'?65:world(s).faction==='demon'?55:60;
export function weekendTick(s,away,advance){
 if(s.ended||s.day>=30||!isRest(s.day))return s;
 const elapsed=Math.min(REST_END,restSeconds(s)+1);
 if(elapsed<REST_END)return changeWorld(s,{restElapsed:elapsed});
 const next=advance({...s,dayResult:'rest',rent:0});
 if(next.day===s.day)return changeWorld(s,{restElapsed:REST_END});
 const late=!isRest(next.day)&&next.day<30&&away;
 return changeWorld({...next,rent:next.rent,rating:Math.max(0,s.rating-(late?0.75:0)),dayResult:late?'late':null},{restElapsed:0,lateDay:late?next.day:null,...(late?{location:world(s).home,mapPos:null,exploring:false}:{})});
}
export const specialGuestHours = s => !s.ended && s.day < 30 && !isRest(s.day) && canPurchase(s);
export const nightWanted=s=>s.day>=8&&!isRest(s.day)&&!isLateDay(s)&&world(s).choice==='both';
export const nightOpen=s=>nightWanted(s)&&world(s).nightDay===s.day&&world(s).nightClosed!==s.day;
export const nightDue=s=>nightWanted(s)&&world(s).nightClosed!==s.day;
export function saleWorld(s,monster,item,enemy){
 const w=world(s),k=monster?'monsterSales':'heroSales'
 const points={...w.supply}
 if(s.day>=20&&s.day<=29&&item?.type==='equipment'&&!['icon-ticket','icon-banana','icon-pizza'].includes(item.icon)){
   const key=(monster?'d':'k')+s.day
   const advantage=!!item.element&&({fire:'lightning',lightning:'ice',ice:'fire'})[item.element]===enemy
   points[key]=Math.max(points[key]||0,1+Math.min(6,item.tier||1)+Number(!!item.element)+2*Number(advantage)+Number(['icon-warblade','icon-ward'].includes(item.icon)))
 }
 return changeWorld(s,{[k]:w[k]+1,supply:points})
}
export const destinations={kingdom:'move1',demon:'move2',neutral:'central'}
export const factionLocked=w=>w.pledged||w.faction!=='neutral'||w.home!=='home'
export const decisionDue=s=>!s.tutorial&&!s.endless&&!s.ended&&s.day>=5&&!factionLocked(world(s))
export function declineKing(s){
 if(!decisionDue(s)||world(s).kingDeclined)return s
 return changeWorld(s,{kingDeclined:true})
}
export function chooseFaction(s,side){
 if(!factionChoice(s,side))return s
 return flag(changeWorld(s,{faction:side,pledged:true}),'invitation',sideName(side)+' 진영 확정')
}
export function chooseTrade(s,accept){
 const w=world(s)
 if(s.day<8||s.ended||w.choice||decisionDue(s))return s
 if(accept||w.faction!=='demon')return changeWorld(s,{choice:accept?'both':'hero'})
 if(w.home==='home'&&s.gold<900)return {...s,bankrupt:true,ended:true,endingId:'bankrupt',forcedBankruptcy:true}
 const moved=w.home==='home'?relocate(changeWorld(s,{location:'move2'}),'move2'):s
 return changeWorld(moved,{choice:'monster',location:world(moved).home,exploring:false,mapPos:null})
}
// Walking to an entrance is independent of permission to enter the village.
export const VILLAGES=new Set(['kingdom','pig','carrot','apple','castle']);
export const entryReason=(s,to=world(s).location)=>!PLACES[to]?'존재하지 않는 장소입니다.':VILLAGES.has(to)&&world(s).home==='home'&&!s.world64?.flags?.['trust-'+to]?'명성이 부족합니다. 첫 이사를 완료한 뒤 입장할 수 있습니다.':'';
// Optional early access. A move still opens the existing faction routes.
export const guardNeeds={
  pig:['icon-potion-red','회복 포션'],carrot:['icon-shield','방패'],
  apple:['icon-book','마법 책'],
  kingdom:['icon-armor','갑옷'],castle:['icon-potion-blue','마나 포션']
}
export const guardPending=(s,id)=>!!guardNeeds[id] && has(s,'request-'+id) && !has(s,'trust-'+id)
export function helpGuard(s,id){
  if(!guardPending(s,id) || s.ended || !isRest(s.day))return s
  const item=s.items?.find(x=>x.icon===guardNeeds[id][0] && x.stock>0 &&
    !x.element && !Object.values(s.equipment||{}).includes(x.id))
  if(!item)return s
  return flag({...s,items:s.items.map(x=>x===item?{...x,stock:x.stock-1}:x)},
    'trust-'+id,PLACES[id].name+' 문지기에게 '+item.name+' 전달. 출입 허가를 받았다.')
}
export const canEnter=(s,to=world(s).location)=>!entryReason(s,to);
export const factionChoice=(s,side)=>decisionDue(s)&&(world(s).kingDeclined?
 (s.day>5||!!s.dayResult)&&['demon','neutral'].includes(side):side==='kingdom')
export const MOVE_COST={move1:900,move2:900,central:900};
// Element requests are unlocked by actual forge training, not elapsed days.
export const visitorDemand=(s,h,storyMode=true)=>storyMode&&!world(s).forge?{...h,preferenceElement:''}:h;
export function relocationReason(s,to){const w=world(s),cost=MOVE_COST[to];if(!cost)return '이사 가능한 부지가 아닙니다.';if(w.home!=='home')return '이미 이사를 완료했습니다.';if(s.day<5)return '5일차부터 이사할 수 있습니다.';if(!factionLocked(w)||destinations[w.faction]!==to)return '확정된 진영의 부지로만 이사할 수 있습니다.';if(s.gold<cost)return `이사 비용 ${cost} G · ${cost-s.gold} G 부족`;if(w.location!==to)return '이사 부지에 먼저 도착하세요.';return '';}
// Find a connected route without opening a locked, destroyed, or special passage.
export function routeTo(s,to){const start=world(s).location;if(!PLACES[to])return [];const queue=[[start]],seen=new Set([start]);while(queue.length){const path=queue.shift(),at=path.at(-1);if(at===to)return path;for(const e of EDGES){if(!edgeOpen(s,e))continue;const next=e.a===at?e.b:e.b===at?e.a:null;if(next&&!seen.has(next)){seen.add(next);queue.push([...path,next]);}}}return [];}
export function travelRoute(s,to){const path=routeTo(s,to);return path.slice(1).reduce((next,stop)=>travel(next,stop),s);}

export function relocate(s,to){const w=world(s),cost=MOVE_COST[to];if(relocationReason(s,to))return s;return flag(changeWorld({...s,gold:s.gold-cost,tunnelOpen:false,tunnelFund:0},{home:to,moveDay:s.day,tunnels:[],marketCycle:0,
  residents:Object.fromEntries(Object.entries(w.residents||{}).map(([id,n])=>[id,
    n.job==='이사 담당자'?{...n,quest:n.area===to?'completed':'closed'}:n]))}), 'moved','상점 이전 완료 · '+PLACES[to].name)}
export function learnForge(s){const w=world(s);if(!canEnter(s))return s;if(w.location==='kingdom'&&w.faction==='kingdom')return changeWorld(s,{forge:'kingdom'});if(w.location==='apple'&&w.faction!=='kingdom')return changeWorld(s,{forge:'apple'});return s}
export function prepareWar(s){
 const w=world(s)
 if(w.war||s.day<30||s.endless)return s
 const support=prefix=>Object.entries(w.supply||{}).reduce((sum,[key,val])=>sum+(key.startsWith(prefix)?val:0),0)
 const flags=keys=>keys.reduce((sum,key)=>sum+Number(has(s,key)),0)
 const hero=support('k')+8*flags(['boarStay','carrotQuest'])+40*flags(['futureKingdom'])+3*flags(['trust-kingdom','trust-pig','trust-carrot'])
 const monster=support('d')+10*flags(['boarJoin'])+7*flags(['carrotFree'])+12*flags(['research'])+40*flags(['futureDemon'])+3*flags(['trust-castle','trust-apple'])
 const k=factionBalance(s)+hero,d=100-factionBalance(s)+monster
 const winner=d>k||d===k&&w.faction==='demon'?'demon':'kingdom'
 const sites=winner==='kingdom'?['banana','tree','apple','castle']:['pig','carrot','kingdom']
 return changeWorld(s,{war:{kingdom:k,demon:d,hero,monster,winner,sites,step:0,done:false}})
}
export function warEndings(s){
 const {war,faction}=world(s)
 if(s.bankrupt||s.gold<0)return ['bankrupt']
 if(!war?.done||s.endless||s.tutorial)return []
 const won=faction==='neutral'?(war.winner==='kingdom'?war.hero>war.monster:war.monster>war.hero):faction===war.winner
 const final=faction==='neutral'?'neutral':faction==='kingdom'?(won?'warKingdom':'warDemon'):(won?'treeRestored':'conquest')
 const perfect=!s.losses&&Array.from({length:29},(_,i)=>i+1).every(d=>isRest(d)||s.raidResults?.[d]==='win')
 return won?[perfect?'good':'lastCustomer',final]:[final]
}
export function finishWar(s){
 const [endingId,...endingQueue]=warEndings(s)
 if(!endingId||s.ended)return s
 return {...s,ended:true,endingId,endingQueue,revivedDaughter:world(s).war?.winner==='demon'}
}
export function warStep(s){const w=world(s),a=w.war;if(!a||a.done)return s;const step=a.step+1;return changeWorld(s,{war:{...a,step,done:step>=a.sites.length}})}
export const sideName=side=>({kingdom:'왕국',demon:'마왕 세력',neutral:'중립'})[side]||'중립';
export const lore=['대마왕은 세계를 정복했지만 세계를 멸망시키지는 않았다. 전쟁에서 입은 큰 상처로 전쟁 직후 사망했다.','딸이 아버지를 묻은 땅에서 세계수가 자랐다. 가지에서 사과와 바나나, 뿌리에서 당근이 탄생했다.','딸의 행동을 따라 당근은 지성, 바나나는 기록, 사과는 마법과 모루 기술을 발전시켰다.','사과의 연구 사고로 세계수가 위기에 처했다. 딸은 오직 마력으로 세계수를 구했고 세 종족은 힘을 잃은 그녀를 세계수 내부로 옮겼다.','딸은 힘을 회복할 시간을 벌기 위해 마력으로 마왕을 만든다. 새로운 마왕은 이전 기억 대신 기록을 읽는다. 세계수가 약해지면 마왕도 약해지고 딸이 부활하면 반복 탄생은 끝난다.','왕국에서 도망친 돼지가 당근을 통해 지성을 얻었다. 바나나와 사과는 도망쳤고 왕국은 당근을 확보했다. 바나나는 기록했지만 사과는 당근을 전설로 여기게 되었다.','당근은 심어 꽃을 피워야 다음 세대로 이어지며 한 번에 4~5마리가 자란다. 개별 능력은 하루 동안 유지되고 중복으로 상승하지 않는다. 세 종족의 힘을 모두 얻으면 특이점을 넘어 영구적으로 세계를 지배할 수준의 힘을 얻는다.','0.1급수는 마법을 사용하는 지역에서 자연적으로 발생하는 희귀한 순수한 물이다. 왕국 지하에도 흐르며 세계수를 유지하는 데 필요하다.'];

export const hostileVillage=(s,id)=>{const w=world(s);return ['pig','carrot','apple','kingdom','castle'].includes(id)&&w.faction!=='neutral'&&PLACES[id].side!==w.faction&&!(id==='carrot'&&has(s,'carrotQuest'));};
export const skipRest=(s,away,advance)=>weekendTick(changeWorld(s,{restElapsed:REST_END-1}),away,advance);

export function nightRemaining(s){
  if(!isNight(s))return null
  return !s.endless&&isRest(s.day)?Math.max(0,REST_END-restSeconds(s)):NIGHT_SECONDS-workSeconds(s)
}
export function acceptGuard(s,id){
  if(!guardNeeds[id]||!entryReason(s,id)||s.ended||!isRest(s.day)||has(s,'request-'+id))return s
  return flag(s,'request-'+id,PLACES[id].name+' 문지기 부탁 수락 · '+guardNeeds[id][1]+' 1개')
}
