import {frontTargets} from './formation.js'
import {eras} from './eras.js'
import {elementBonus} from './marketRules.js'
import {generation,bossDay,weekIndex} from './calendar.js'
export const BOSS_INTERVAL=5
export const titles=['','아빠를 닮음','할아버지의 유산','화염의 후계자','가문의 자존심','최후의 마왕']
const patterns=[{name:'화염 폭발',every:3,chance:.8,desc:'전체 1.7배 공격',kind:'area'},{name:'연속 공격',every:2,chance:.65,desc:'2회 공격',kind:'double'},{name:'마력 회복',every:4,chance:.75,desc:'최대 체력의 12% 회복',kind:'heal'},{name:'강력한 일격',every:4,chance:.7,desc:'2.2배 공격',kind:'heavy'}]
const storyBossFor=(day,seed=0)=>{const g=generation(day),tier=Math.min(6,g),isBoss=bossDay(day),stage=weekIndex(day)+1;const elements=['ice','fire','lightning'],labels=['냉기','화염','번개'];const index=((Math.floor(seed)%3+day)%3+3)%3;const pattern=patterns[((Math.floor(seed)%4+day)%4+4)%4];const count=isBoss?1:Math.min(6,tier+Math.floor((stage-1)/3));const hp=(isBoss?140:85+stage*5)+75*(tier-1);return {g,isBoss,stage,count,name:isBoss?`제${g}대 마왕`:`제${g}대 마왕의 부하 ${stage}`,title:isBoss?titles[g-1]||`${g}대의 후계자`:'',element:elements[index],elementLabel:labels[index],hp,atk:(isBoss?14:9+Math.floor(stage/2))+4*(tier-1),def:5+2*(tier-1),party:tier,pattern}}
// Endless stats grow on every day; keep the sprite/party caps independent of difficulty.
export function bossFor(day,seed=0,endless=false,region=0){
 let b=storyBossFor(endless?Math.floor((day-1)/5)*7+(day-1)%5+1:day,seed);if(endless)b={...b,hp:90+12*(day-1),atk:9+Math.floor((day-1)*1.2),def:5+Math.floor((day-1)*.55)};const r=Math.max(0,Math.min(3,region||0)),e=eras[r];return {...b,region:r,era:e.name,tech:e.tech,hp:Math.ceil(b.hp*e.hp),atk:Math.ceil(b.atk*e.atk),def:b.def+e.def,pattern:r===2?{name:"자동 복구",every:4,chance:.75,kind:"heal",desc:"체력 12% 회복"}:r===3?{name:"공간 전환",every:3,chance:.75,kind:"double",desc:"연속 공격"}:b.pattern};
}
export function endlessMember(h,day){const extra=Math.max(0,day-30);if(!extra)return {...h};return {...h,hp:h.hp+3*extra,max:(h.max||h.hp)+3*extra,atk:h.atk+Math.floor(extra*1.2),def:h.def+Math.floor(extra*.65)}}
export function enemiesFor(b){const rep=(b.stage-1)%4; return Array.from({length:b.count},(_,i)=>({name:b.isKingdom?b.name+' '+(i+1):b.isBoss?b.name:([['고블린','마법 임프','방패병','정찰병'],['마력 골렘','마도 임프','마도 기사','룬 정찰병'],['기계 골렘','자동인형','기계 기사','정찰 로봇'],['초월 골렘','마도 AI','에너지 기사','홀로그램']][b.region||0])[rep]+' '+(i+1),sprite:b.isKingdom?'hero-'+(i%6)+'-1-0':(b.isBoss?'boss-'+Math.min(6,b.g):`minion-${rep}`)+'-'+b.element,hp:Math.floor(b.hp/b.count)+(i<b.hp%b.count?1:0),max:Math.floor(b.hp/b.count)+(i<b.hp%b.count?1:0)}))}
export const ending=s=>s.bankrupt||s.gold<0?'bankrupt':s.endingId||'neutral'
export function round(b){if(b.done)return b;const team=b.team.map(h=>({...h})),enemies=b.enemies.map(e=>({...e})),t=b.turn+1,log=[],events=[];const emit=(side,from,to,damage,kind)=>events.push({side,from,to,damage,kind});const finish=()=>{const hp=enemies.reduce((s,e)=>s+e.hp,0);return {...b,team,enemies,hp,turn:t,events,eventCount:log.length,log:[...log,...b.log].slice(0,40),done:hp<=0?'win':team.every(h=>h.hp<=0)||t>=40?'loss':''}};if(!team.some(h=>h.equipped??(h.atk>27||h.def>3||h.potion))){team.forEach((h,i)=>{const d=Math.min(40,h.hp);h.hp-=d;emit('enemy',0,i,d,'normal')});log.push(t>=3?'장비 부족으로 공략 실패!':'장비가 부족해 공략이 어렵습니다.');return finish()}
for(const [i,h] of team.entries()){const j=enemies.findIndex(e=>e.hp>0);if(h.hp<=0||j<0)continue;if(Math.random()<.9){const d=Math.max(1,h.atk-b.boss.def+elementBonus(h.element,b.boss.element));enemies[j].hp=Math.max(0,enemies[j].hp-d);emit('hero',i,j,d,h.element||'normal');log.push(`${h.name} → ${enemies[j].name} · ${d} 피해`)}else{emit('hero',i,j,0,'miss');log.push(h.name+' 공격 실패')}}
for(const [i,e] of enemies.entries()){if(e.hp<=0)continue;const p=b.boss.pattern,special=t%p.every===0&&i===0;const kind=special?p.kind:'normal';if(Math.random()> (special?p.chance:.9))continue;if(kind==='heal'){const d=Math.min(e.max-e.hp,Math.ceil(e.max*.12));e.hp+=d;log.push(e.name+' 회복 +'+d);continue}const alive=team.map((h,j)=>h.hp>0?j:-1).filter(j=>j>=0);const front=frontTargets(team);const targets=kind==='area'?alive:front.length?[front[i%front.length]]:[];for(const j of targets){const h=team[j];for(let k=0;k<(kind==='double'?2:1)&&h.hp>0;k++){const d=Math.max(1,Math.round(b.boss.atk*(kind==='area'?1.7:kind==='heavy'?2.2:1)/Math.sqrt(b.boss.count)-h.def));h.hp=Math.max(0,h.hp-d);emit('enemy',i,j,d,b.boss.element);log.push(`${e.name} → ${h.name} · ${d} 피해`);if(h.hp>0&&h.hp<=40&&h.potion){h.hp=Math.min(120,h.hp+45);h.potion=false;log.push(h.name+' 물약 사용')}}}}
return finish()}

// Resolve one actor at a time, alternating sides.
export function action(b,rng=Math.random){
 if(b.done)return b;
 const team=b.team.map(h=>({...h})),enemies=b.enemies.map(e=>({...e}));
 const side=b.nextSide||'hero', own=side==='hero'?team:enemies, other=side==='hero'?enemies:team;
 const cursor=b.cursors||{hero:0,enemy:0}; let i=-1;
 for(let k=0;k<own.length;k++){const j=(cursor[side]+k)%own.length;if(own[j].hp>0){i=j;break}}
 const t=b.turn+Number(side==='hero'),events=[],log=[];
 const alive=other.map((h,j)=>h.hp>0?j:-1).filter(j=>j>=0);
 const j=side==='enemy'?frontTargets(team)[0]:alive[0];
 if(i>=0&&j!==undefined){
  const h=own[i],p=b.boss.pattern, special=side==='enemy'&&t>0&&t%p.every===0;
  const unarmed=!team.some(x=>!x.utility&&(x.innate||(x.equipped??(x.atk>27||x.def>3||x.potion))));
  const kind=side==='hero'?(h.element||'normal'):b.boss.element;
  if(side==='hero'&&h.utility){log.push(h.name+' · 비밀 통로 안내');}
  else if(special&&p.kind==='heal'){
   if(rng()<p.chance){const heal=Math.min(h.max-h.hp,Math.ceil(h.max*.12));h.hp+=heal;events.push({side,from:i,to:i,heal,damage:0,kind:'heal'});log.push(h.name+' 회복 +'+heal)}else log.push(h.name+' 회복 실패');
  }else{
   const hit=side==='enemy'&&unarmed||rng()<(special?p.chance:.9);
   const targets=special&&p.kind==='area'?alive:[j];
   for(const targetIndex of targets){const target=other[targetIndex];let d=0;
    if(hit){
     const ward=b.boss.region===1&&t%3===0?4:b.boss.region===3&&t%4===0?3:0;
     const base=side==='hero'?(unarmed?0:Math.max(1,h.atk-b.boss.def-ward+elementBonus(h.element,b.boss.element))):unarmed?40:Math.max(1,Math.round(b.boss.atk*(special&&p.kind==='heavy'?2.2:special&&p.kind==='area'?1.7:1)/Math.sqrt(b.boss.count)-target.def+elementBonus(b.boss.element,target.element)));
     const hits=special&&p.kind==='double'?2:1;
     d=Math.min(target.hp,base*hits);target.hp-=d;
     if(side==='enemy'&&target.hp>0&&target.hp<=40&&target.potion){const heal=Math.min(45,(target.max||120)-target.hp);target.hp+=heal;events.push({side:'hero',from:targetIndex,to:targetIndex,heal,damage:0,kind:'heal'});target.potion=false;log.push(target.name+' 물약 사용')}
    }
    events.push({side,from:i,to:targetIndex,damage:d,kind:hit?kind:'miss'});log.push(h.name+' → '+target.name+' · '+(hit?d+' 피해':'공격 실패'));
   }
  }
 }
 const hp=enemies.reduce((n,e)=>n+e.hp,0);
 return {...b,team,enemies,hp,turn:t,step:(b.step||0)+1,nextSide:side==='hero'?'enemy':'hero',cursors:{...cursor,[side]:Math.max(0,i+1)},events,log:[...log,...b.log].slice(0,40),done:hp<=0?'win':team.every(h=>h.hp<=0)||t>=80&&side==='enemy'?'loss':''}
}
