// Story expansion. Original region grades and saves remain separate from world locations.
export const PLACES={kingdom:{name:'왕국',x:0,y:9,side:'kingdom',icon:'🏰'},pig:{name:'돼지 마을',x:0,y:5,side:'kingdom',icon:'🐷'},city:{name:'신도시 (미래)',x:0,y:0,side:'neutral',icon:'🏙'},carrot:{name:'당근 마을',x:3,y:8,side:'kingdom',icon:'🥕'},banana:{name:'바나나 마을',x:6,y:7,side:'demon',icon:'🍌'},move1:{name:'이사 1',x:3,y:4,side:'kingdom',icon:'🏪'},move2:{name:'이사 2',x:8,y:6,side:'demon',icon:'🏪'},home:{name:'초기 상점',x:5,y:2,side:'neutral',icon:'🏠'},apple:{name:'사과 마을',x:7,y:1,side:'demon',icon:'🍎'},castle:{name:'마왕성',x:10,y:2,side:'demon',icon:'🏰'},tree:{name:'세계수',x:9,y:4,side:'demon',icon:'🌳'},witch:{name:'노파의 숲',x:3,y:1,side:'neutral',icon:'🌲'}};
export const EDGES=[
 ['kingdom','pig','road'],['kingdom','carrot','road'],['pig','move1','road'],['carrot','move1','road'],['move1','home','road'],['carrot','banana','road'],['banana','move2','road'],['move1','banana','road'],['move2','tree','road'],['tree','apple','road'],['apple','castle','road'],['tree','castle','road'],
 ['pig','carrot','shortcut','boulder'],['home','move1','shortcut','forest'],['home','move2','shortcut','rune'],['home','witch','road'],['home','tree','broken'],['pig','apple','old'],['pig','city','portal'],['apple','city','portal'],['witch','city','portal'],['tree','castle','magic']
].map(([a,b,type,gate],i)=>({id:i,a,b,type,gate}));
export const WEEK=['월','화','수','목','금','토','일'];
export const weekIndex=day=>(Math.max(1,day)-1)%7;
export const isRest=day=>weekIndex(day)>=4;
export const newWorld=()=>({home:'home',location:'home',forestTools:[],exploring:false,mapPos:null,restElapsed:0,lateDay:null,faction:'neutral',choice:null,forge:null,flags:{},heroSales:0,monsterSales:0,nightDay:0,nightArrivals:0,nightClosed:0,war:null,log:[]});
export const world=s=>({...newWorld(),...s.world64,flags:{...s.world64?.flags},log:s.world64?.log||[]});
export const changeWorld=(s,delta)=>({...s,world64:{...world(s),...delta}});
export function flag(s,k,message){const w=world(s);return changeWorld(s,{flags:{...w.flags,[k]:true},log:message?[...w.log,message].slice(-60):w.log})}
export const has=(s,k)=>!!world(s).flags[k];
export const equipped=s=>s.items?.find(x=>x.id===s.equipment?.weapon);
export const hasPass=s=>s.items?.some(x=>x.icon==='icon-ticket'&&x.stock>0);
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
 return changeWorld({...next,rent:s.rent,rating:Math.max(0,s.rating-(late?0.75:0)),dayResult:late?'late':null},{restElapsed:0,lateDay:late?next.day:null,...(late?{location:world(s).home,mapPos:null,exploring:false}:{})});
}
export const specialGuestHours = s => !s.ended && s.day < 30 && !isRest(s.day) && canPurchase(s);
export const nightWanted=s=>s.day>=8&&!isRest(s.day)&&!isLateDay(s)&&world(s).choice==='both';
export const nightOpen=s=>nightWanted(s)&&world(s).nightDay===s.day&&world(s).nightClosed!==s.day;
export const nightDue=s=>nightWanted(s)&&world(s).nightClosed!==s.day;
export function saleWorld(s,monster){const w=world(s),k=monster?'monsterSales':'heroSales';return changeWorld(s,{[k]:w[k]+1})}
export function chooseFaction(s,side){const w=world(s);if(!factionChoice(s,side))return s;return changeWorld(s,{faction:side,log:[...w.log,side==='kingdom'?'왕국과 협력을 약속했다.':'마왕 세력과 협력을 약속했다.']})}
// Walking to an entrance is independent of permission to enter the village.
export const VILLAGES=new Set(['kingdom','pig','carrot','banana','apple','castle','tree','city']);
export const entryReason=(s,to=world(s).location)=>!PLACES[to]?'존재하지 않는 장소입니다.':VILLAGES.has(to)&&world(s).home==='home'&&!s.world64?.flags?.['trust-'+to]?'명성이 부족합니다. 첫 이사를 완료한 뒤 입장할 수 있습니다.':'';
// Optional early access. A move still opens the existing faction routes.
export const guardNeeds={
  pig:['icon-potion-red','회복 포션'],carrot:['icon-shield','방패'],
  banana:['icon-banana','바나나'],apple:['icon-book','마법 책'],
  kingdom:['icon-armor','갑옷'],castle:['icon-potion-blue','마나 포션']
}
export function helpGuard(s,id){
  if(!guardNeeds[id] || !entryReason(s,id) || s.ended || !isRest(s.day))return s
  const item=s.items?.find(x=>x.icon===guardNeeds[id][0] && x.stock>0 &&
    !x.element && !Object.values(s.equipment||{}).includes(x.id))
  if(!item)return s
  return flag({...s,items:s.items.map(x=>x===item?{...x,stock:x.stock-1}:x)},
    'trust-'+id,PLACES[id].name+' 문지기에게 '+item.name+' 전달. 출입 허가를 받았다.')
}
export const canEnter=(s,to=world(s).location)=>!entryReason(s,to);
export const factionChoice=(s,side)=>{const w=world(s);return canEnter(s)&&w.faction==='neutral'&&s.day>(w.moveDay||0)&&['kingdom','demon'].includes(side)&&w.location===(side==='kingdom'?'pig':'banana')&&w.home===(side==='kingdom'?'move1':'move2');};
export const MOVE_COST={move1:1200,move2:1200};
// Element requests are unlocked by actual forge training, not elapsed days.
export const visitorDemand=(s,h,storyMode=true)=>storyMode&&!world(s).forge?{...h,preferenceElement:''}:h;
export function relocationReason(s,to){const w=world(s),cost=MOVE_COST[to];if(!cost)return '이사 가능한 부지가 아닙니다.';if(w.home!=='home')return '이미 이사를 완료했습니다.';if(s.day<5)return '5일차부터 이사할 수 있습니다.';if(s.gold<cost)return `이사 비용 ${cost} G · ${cost-s.gold} G 부족`;if(w.location!==to)return '이사 부지에 먼저 도착하세요.';return '';}
// Find a connected route without opening a locked, destroyed, or special passage.
export function routeTo(s,to){const start=world(s).location;if(!PLACES[to])return [];const queue=[[start]],seen=new Set([start]);while(queue.length){const path=queue.shift(),at=path.at(-1);if(at===to)return path;for(const e of EDGES){if(!edgeOpen(s,e))continue;const next=e.a===at?e.b:e.b===at?e.a:null;if(next&&!seen.has(next)){seen.add(next);queue.push([...path,next]);}}}return [];}
export function travelRoute(s,to){const path=routeTo(s,to);return path.slice(1).reduce((next,stop)=>travel(next,stop),s);}

export function relocate(s,to){const w=world(s),cost=MOVE_COST[to];if(relocationReason(s,to))return s;return flag(changeWorld({...s,gold:s.gold-cost,tunnelOpen:false,tunnelFund:0},{home:to,moveDay:s.day,tunnels:[],marketCycle:0,
  residents:Object.fromEntries(Object.entries(w.residents||{}).map(([id,n])=>[id,
    n.job==='이사 담당자'?{...n,quest:n.area===to?'completed':'closed'}:n]))}), 'invitation','첫 이사: 밤에 국왕과 바나나가 각각 협력을 요청했다. 다음 날 각 마을에서 결정할 수 있다.')}
export function learnForge(s){const w=world(s);if(!canEnter(s))return s;if(w.location==='kingdom'&&w.faction==='kingdom')return changeWorld(s,{forge:'kingdom'});if(w.location==='apple'&&w.faction!=='kingdom')return changeWorld(s,{forge:'apple'});return s}
export function prepareWar(s){const w=world(s);if(w.war||s.day<30)return s;const k=20+Math.min(40,w.heroSales*2)+(w.faction==='kingdom'?5:0)+(has(s,'futureKingdom')?40:0)+(has(s,'boarStay')?8:0);const d=20+Math.min(40,w.monsterSales*2)+(w.faction==='demon'?5:0)+(has(s,'research')?12:0)+(has(s,'carrotFree')?7:0)+(has(s,'boarJoin')?10:0)+(has(s,'futureDemon')?40:0);const winner=d>k?'demon':k>d?'kingdom':w.faction==='demon'?'demon':'kingdom';const sites=winner==='kingdom'?['banana','tree','apple','castle']:['pig','carrot','kingdom'];return changeWorld(s,{war:{kingdom:k,demon:d,winner,sites,step:0,done:false}})}
export function warStep(s){const w=world(s),a=w.war;if(!a||a.done)return s;const step=a.step+1;return changeWorld(s,{war:{...a,step,done:step>=a.sites.length}})}
export const sideName=side=>({kingdom:'왕국',demon:'마왕 세력',neutral:'중립'})[side]||'중립';
export const lore=['대마왕은 세계를 정복했지만 세계를 멸망시키지는 않았다. 전쟁에서 입은 큰 상처로 전쟁 직후 사망했다.','딸이 아버지를 묻은 땅에서 세계수가 자랐다. 가지에서 사과와 바나나, 뿌리에서 당근이 탄생했다.','딸의 행동을 따라 당근은 지성, 바나나는 기록, 사과는 마법과 모루 기술을 발전시켰다.','사과의 연구 사고로 세계수가 위기에 처했다. 딸은 오직 마력으로 세계수를 구했고 세 종족은 힘을 잃은 그녀를 세계수 내부로 옮겼다.','딸은 힘을 회복할 시간을 벌기 위해 마력으로 마왕을 만든다. 새로운 마왕은 이전 기억 대신 기록을 읽는다. 세계수가 약해지면 마왕도 약해지고 딸이 부활하면 반복 탄생은 끝난다.','왕국에서 도망친 돼지가 당근을 통해 지성을 얻었다. 바나나와 사과는 도망쳤고 왕국은 당근을 확보했다. 바나나는 기록했지만 사과는 당근을 전설로 여기게 되었다.','당근은 심어 꽃을 피워야 다음 세대로 이어지며 한 번에 4~5마리가 자란다. 개별 능력은 하루 동안 유지되고 중복으로 상승하지 않는다. 세 종족의 힘을 모두 얻으면 특이점을 넘어 영구적으로 세계를 지배할 수준의 힘을 얻는다.','0.1급수는 마법을 사용하는 지역에서 자연적으로 발생하는 희귀한 순수한 물이다. 왕국 지하에도 흐르며 세계수를 유지하는 데 필요하다.'];

export const hostileVillage=(s,id)=>{const w=world(s);return ['pig','carrot','banana','apple','kingdom','castle'].includes(id)&&w.faction!=='neutral'&&PLACES[id].side!==w.faction&&!(id==='carrot'&&has(s,'carrotQuest'));};
export const skipRest=(s,away,advance)=>weekendTick(changeWorld(s,{restElapsed:REST_END-1}),away,advance);
