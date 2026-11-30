import {castleBattle,merchantMember,castleGearReady} from './adventure.js'
export const PARTNER_DAYS=3
export const partnerAvailable=s=>!s.endless&&!s.ended&&!s.wedding&&!s.partner&&s.day>=2
export const partnerActive=s=>s.partner?.status==='preparing'&&s.day<s.partner.start+PARTNER_DAYS
export const partnerRemaining=s=>Math.max(0,(s.partner?.start||0)+PARTNER_DAYS-s.day)
export const recruit=s=>partnerAvailable(s)?{...s,partner:{status:'preparing',start:s.day}}:s
export const expirePartner=s=>s.partner?.status==='preparing'&&!partnerActive(s)?{...s,partner:{...s.partner,status:'failed'}}:s
export function partnerBattle(s,stage){if(!partnerActive(s)||!castleGearReady(s))return null;const b=castleBattle(s,stage);if(!b)return null;const ally={name:'동업 용사',i:0,job:'기사',hp:145,max:145,atk:Math.round(34+(s.region||0)*14+s.day*1.8),def:12+(s.region||0)*5,equipped:true,gear:'icon-sword',element:'ice'};return {...b,team:[...b.team,ally],partnerBattle:true,log:[`동업 용사와 함께 · ${stage}/4`]}}
export function rivalBattle(s){const ally=merchantMember(s),hp=150+s.region*45+s.day*4;return {boss:{name:'동업 용사',g:1,isBoss:false,stage:1,count:1,hp,atk:30+s.region*12+s.day*2,def:12+s.region*5,element:'ice',pattern:{kind:'double',every:4,chance:.6}},enemies:[{name:'동업 용사',sprite:'hero-0-1-0',hp,max:hp}],team:[ally],hp,events:[],turn:0,log:['두 동업자의 친선 결투.'],done:'',rival:true}}
export const departureDue=s=>!!(s.wedding?.attended&&(s.wedding.region??0)===0&&!s.wedding.departureSeen&&s.wedding.argumentDay!=null&&s.day>=s.wedding.argumentDay+1)
export const markDeparture=s=>departureDue(s)?{...s,wedding:{...s.wedding,departureSeen:true,departureDay:s.day}}:s
