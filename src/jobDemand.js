import {demandPool} from './marketRules.js'
import {JOBS} from './town.js'
const S='icon-sword', D='icon-shield', A='icon-armor', R='icon-potion-red', M='icon-potion-blue', W='icon-staff', B='icon-book', N='icon-shuriken', T='icon-talisman', H='icon-mace', P='icon-pizza', K='icon-ticket', BN='icon-banana'
// Primary gear, followed by suitable consumables/support. No generic weapon fallback.
export const JOB_GOODS={기사:[S,D,A,R,P,'icon-warblade','icon-ward'],성기사:[S,D,A,H,T,R,M,P],도적:[N,R,K,P],궁수:[N,R,K,P],마법사:[W,B,M,T,R,P],학자:[B,W,M,T,K,R,P],전사:[S,H,A,D,R,P,'icon-warblade','icon-ward'],수도사:[H,T,D,R,M,P],연금술사:[R,M,B,T,P],음유시인:[B,T,M,R,P],마검사:[S,W,A,M,R,P],바나나:[BN]}
export function goodsForJob(job,day,region=0,regionSince=1){const pool=demandPool(day,region,regionSince);return (JOB_GOODS[job]||[]).filter(icon=>icon===BN||pool.includes(icon))}
export function eligibleJobs(day,region=0,regionSince=1){return JOBS.map((job,i)=>({job,i,goods:goodsForJob(job,day,region,regionSince)})).filter(j=>j.goods.length)}
export function chooseJobDemand(day,region=0,regionSince=1,rng=Math.random){const all=eligibleJobs(day,region,regionSince);const banana=all.find(j=>j.job==='바나나');const regular=all.filter(j=>j!==banana);const pick=(!regular.length||region===0&&rng()<1/12)?banana:regular[Math.min(regular.length-1,Math.floor(rng()*regular.length))];if(!pick)return null;const primary=pick.goods.filter(x=>![R,M,P,K].includes(x));const choices=primary.length&&rng()<.72?primary:pick.goods;return {...pick,icon:choices[Math.min(choices.length-1,Math.floor(rng()*choices.length))]}}
