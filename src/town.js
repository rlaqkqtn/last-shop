export const WEDDING_CHANCE=.0777
export const JOBS=['기사','성기사','도적','궁수','마법사','학자','전사','수도사','연금술사','음유시인','마검사','바나나']
const bonuses=[[4,4],[2,6],[8,0],[7,1],[8,0],[5,2],[10,1],[3,5],[3,2],[4,2],[8,3],[0,0]]
export function memberFor(hero,gear={}){
 const banana=hero.personality==='바나나'||hero.banana||hero.i===11
 const [atk,def]=bonuses[hero.i]||[0,0]
 const base={monster:!!hero.monster,name:hero.name,i:hero.i,job:hero.job||JOBS[hero.i]||'용사',hp:120,max:120,atk:20,def:3,potion:false,equipped:false,...gear}
 return banana?{...base,hp:180,max:180,atk:Math.max(55,base.atk+22),def:Math.max(12,base.def+8),innate:true,utility:false}:{...base,atk:base.atk+atk,def:base.def+def}
}
export function rollWedding(s,rng=Math.random){
 if(!s.firstBossCleared||s.wedding||((s.region||0)===0&&(s.partner?.status==='preparing'||s.partner?.status==='rivalWon'))||s.weddingRollDay===s.day||s.ended)return s
 return {...s,weddingRollDay:s.day,wedding:rng()<WEDDING_CHANCE?{day:s.day,region:s.region||0,attended:false,argumentDay:null,departureSeen:false,lastCheck:null}:null}
}
export function attendWedding(s){
 if(!s.dayResult||!s.wedding||s.wedding.attended||s.ended)return s
 const gift=Math.min(50,Math.max(0,s.gold));return {...s,gold:s.gold-gift,rating:Math.min(5,s.rating+.5),wedding:{...s.wedding,attended:true,gift}}
}
export function visitCouple(s,rng=Math.random){
 const w=s.wedding;if((w?.region??0)!==0||!s.dayResult||!w?.attended||w.day>=s.day||w.departureSeen||s.ended)return s
 if(w.argumentDay!=null)return s
 if(w.argumentDay!=null||w.lastCheck===s.day)return s
 return {...s,wedding:{...w,lastCheck:s.day,argumentDay:rng()<.5?s.day:null}}
}
