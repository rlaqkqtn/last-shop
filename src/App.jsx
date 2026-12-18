import {purchaseQuantity} from './transactions.js'
import {Workshop} from './Workshop.jsx'
import {learnRecipe} from './workshop.js'
import {bossDate,guestVisit,guestDay,bossDay} from './calendar.js'
import {wallet} from './progression66.js'
import {finishWar,decisionDue,chooseTrade,chooseFaction,declineKing} from './world64.js'
import {makeLootOffers} from './raidLoot.js'
import {NIGHT_SECONDS,REST_END,workSeconds,workTick} from './world64.js'
import ToolBench from './ToolBench.jsx'
import {migrateForest} from './forestry.js'
import {trees as forestTrees} from './field65.js'
import {goals,learned,trackAction,afterSuccess} from './guide67.js'
import {shopLayout} from './layout67.js'
import {LayoutEditor} from './Layout67.jsx'
import {discoverMarket,connected,scattered,dealers67,dealerStock} from './dealer67.js'
import {monsterVisitor,bundleQuote,extraOffer} from './monster67.js'
import {shopRegion,marketSince} from './shopRegion67.js'
import {walkPose,stepPhase} from './walkPose67.js'
import {skillBalance,carryLimit,carriedCount,pickUp,unload} from './progression66.js'
import World64 from './World64.jsx'
import {MiniMap64} from './WorldWalk.jsx'
import {MAP_SCHEMA,spawnAt,pointOf} from './field65.js'
import {specialGuestHours,newWorld,world,changeWorld,flag,has,isRest,weekIndex,WEEK,nightOpen,nightDue,canExplore,saleWorld,prepareWar,PLACES,sideName,visitorDemand,restSeconds,weekendTick,isLateDay,canPurchase,nightShouldStart,nightShouldClose,skipRest} from './world64.js'
import {DEFAULT_KEYS,KEY_OPTIONS,keyLabel,cleanKeys,keyHeld,TECH_NAME,COMPUTER_COST,TABLE_COST,PHONE_COST,debugTable,buyTech,debugAvailable,debugOrder} from './debug62.js'
import packageInfo from '../package.json'
import {customAvatarURL} from './avatar57.js'
import {avatarAsset,selectAppearance} from './costumes.js'
import {residentPositions,residentSpeaker,residentLine,isMobile} from './residents56.js'
import {AchievementCelebration} from './celebration56.jsx'
import {leftName,canVisitRoad} from './sideVillages.js'
import {localUsed,weddingFor,moveRegion,oldStockValue,sellOldStock,weddingTitle,serviceAt,coffee,speedBoost,computerUse,repair,COFFEE_COST,REPAIR_COST,food,pigAccess,feedPig,returned,rearChoice} from './world53'
import {cityLife} from './cityLife'
import {mayContinueEnding,continueEnding,endingPresentation} from './endingContinuation'
import {formationFor} from './formation'
import {chooseJobDemand} from './jobDemand'
import WeddingHall from './WeddingHall'
import {readLibrary,writeLibrary,saveSlot,clearSlot,cleanDesigns,validPixels} from './designLibrary'
import {enableBattleAudio,playHit,playBossIntro,playSceneSound,playAchievementSound,setGameAudioEnabled,setGameVolume} from './battleAudio'
import {EndingPhoto,EndingCinema,TaxiCinema,MovingCinema} from './Cinematics'
import {partnerAvailable,partnerActive,partnerRemaining,recruit,expirePartner,partnerBattle,rivalBattle,departureDue,markDeparture} from './story49'
import {eras} from './eras'
import {ACHIEVEMENTS,newStats,stats,tradeProgress,earned,visit,sign,allVisited,allSigns} from './achievements'
import {ArmoredSprite,BattleModel,battleLoadout} from './BattleGear'
import {officialTarget,officialBoards,relocationDesk} from './officialLayout'
import {ENDINGS,endingId,finishEnding,gearSlot,wear,unwear,merchantMember,DEVICE_COST,buyDevice,couponAvailable,cartQuote,checkout,readyParcels,collectParcels,phoneOffer,fulfillPhone,canLineage,deliveryPrice,castleGearReady,rearPathOpen,castleBattle,TRAVEL_COST,buyTravelTicket} from './adventure'
import {walk,portalAt,directionHeld,castleFields,caughtByMagic} from './movement'
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { itemsData, catalog, rentFor } from './items'
import './shop.css'
import { LOOT_AGE_LIMIT, lootNames, preference, normalizeLoot, ageLoot, dealerPrice, lootCount,groupLoot } from './loot'
import { bossFor, enemiesFor, ending, action, endlessMember, BOSS_INTERVAL } from './campaign'
import {FRIDGE_COST, ALTAR_SLOTS, altarRequired, altarCount, depositAltar, buyFridge, equipDemon} from './altar'
import {DemonArmor,armorParts} from './DemonArmor'
import { PixelEditor, Customizer, CharacterArt, weaponGroup, Tabs, regions } from './extras'
import {restAdvance,recordRaid,resolveOffer,sellBatch,sellGroupedLoot,nextDayState} from './transactions'
import {makeUsed,usedBuyPrice,usedSellPrice,sellUsed,normalizeUsed,usedDealerIndex,dealerNames} from './usedGoods'
import {VISITOR_SLOTS,patiencePct,timeoutLine,stepVisitors,addParty,POOR_CHANCE,countArrivals,acceptsItem,bananaRatingBonus,giftProtection,isBanana} from './visitors'
import { quoteRaise, stepFor, saleLimit, lootLimit, initialSale, initialLoot } from './negotiation'

import {requestPizza,donatePizza,firstBossClearedFromSave,canMeetOldWoman,canUseAltar,reportOldWoman} from './secretRoute'

import {JOBS,memberFor,attendWedding,visitCouple} from './town'
import {elementNames,beats,weakness,unlocked,officialGoods,desiredElement,forgeChoices,forgeCost,forgeItem,forgeInventory,stalls,regionAllows,regionGrade,dealerGoodsFor,canEnchant} from './marketRules'

const KEY = 'lastshop_save'
const ENDLESS_KEY='lastshop_endless_save', RECORD_KEY='lastshop_endless_records'
const readRecords=()=>{try{return JSON.parse(localStorage.getItem(RECORD_KEY))||{}}catch{return {}}}
const recordRun=(old,s)=>({days:Math.max(old.days||0,s.wins+s.losses),wins:Math.max(old.wins||0,s.wins||0),gold:Math.max(old.gold||0,s.gold||0),sales:Math.max(old.sales||0,s.soldCount||0)})
const MARKET_W=480, MARKET_H=320, TOWN_W=720, TOWN_H=460
const int=(v,d=0,min=0,max=100000000)=>Number.isFinite(v)?Math.max(min,Math.min(max,Math.floor(v))):d

const upgrade=(s,key,cost,max)=>skillBalance(s)<cost||Number(s[key]||0)>=max?s:{...s,[key]:Number(s[key]||0)+1}
const clamp = (n, a, b) => Math.max(a, Math.min(b, n))
const cleanName=(v,fallback)=>typeof v==='string'&&v.trim()?v.trim().slice(0,24):fallback
const art = (n) => `${import.meta.env.BASE_URL}pixel/${n}.png`

const fresh = () => ({
  world64:newWorld(), progress:newStats(),progressTracked:true, day: 1, playerName:'상점주인',shopName:'LAST SHOP',
  gold: 1300,
  rent: 150, region: 0, appearance: {hair:0,shirt:0,skin:0}, designs: {}, regionSince:1, dayResult: null,
  soldCount: 0, dailyVisitors:0,totalVisitors:0,rescueEvent:null,
  rating: 3.5,
  items: catalog.map((x) => ({ ...x })),
  lootItems: [], usedItems: [], pendingOffers: [], lootDraft:null,
  lootIntroSeen: false,
  modeUnlocked: false,
  eye: 0,
  haggle: 0,
  speed: 0, smith: 0,
  wins: 0,
  losses: 0,
  orders: [],
  party: [],
  seen: {},
  ended: false,
  bankrupt: false, rescueUsed:false, rescueTickets:0, firstGift:false, secretRoute:"new", pizzaGiven:0, oldTalkDay:null, demonRecipeKnown:false, fridge:false, altarSlots:[], demonGeneration:null, demonAwakened:false, demonEquipped:false, challengeGeneration:null,
  bossCycle:BOSS_INTERVAL,firstBossPending:false,bossWins:0,firstBossCleared:false,wedding:null,weddings:{},weddingRollDay:null,pigPizza:false,computerBroken:false,coffeeUntil:0,
  tunnelFund:0,tunnelOpen:false,equipment:{},bananaSold:false,computer:false,phone:false,debugTable:false,cityVisited:false,parcelOrders:[],couponUsedDays:[],phoneDay:null,endingId:null,
  patternSeed: Math.floor(Math.random()*2147483647),
})

function load(endless=false) {
  try {
    let local=null;try{local=localStorage.getItem(endless?ENDLESS_KEY:KEY)}catch{}
    const raw = local || (endless?'null':decodeURIComponent(document.cookie.match(/(?:^|; )lastshop_v5=([^;]+)/)?.[1] || 'null'))
    const parsed = JSON.parse(raw)
    if (!parsed || !Array.isArray(parsed.items)) return null
    return {
      ...fresh(),
      ...parsed,endingId:ENDINGS.some(([id])=>id===parsed.endingId)?parsed.endingId:null,
      world64:migrateForest({...newWorld(),...parsed.world64,...(parsed.world64?.home==='city'||!PLACES[parsed.world64?.home]?{home:'home'}:{}),...(!PLACES[parsed.world64?.location]?{location:'home',mapPos:null,exploring:false}:{}),...(parsed.world64?.pledged===undefined&&parsed.world64?.home!=='home'&&parsed.world64?.home?{pledged:true,faction:parsed.world64.home==='move1'?'kingdom':parsed.world64.home==='move2'?'demon':'neutral'}:{})},parsed.day||1,forestTrees),weddings:{...parsed.weddings,...(parsed.wedding&&parsed.wedding.region!==undefined&&parsed.wedding.region!==parsed.region?{[parsed.wedding.region]:parsed.wedding}:{})},wedding:parsed.wedding?.region!==undefined&&parsed.wedding.region!==parsed.region?parsed.weddings?.[parsed.region]||null:parsed.wedding||null,progressTracked:parsed.progressTracked===true,progress:stats(parsed),
      playerName:cleanName(parsed.playerName,'상점주인'),shopName:cleanName(parsed.shopName,'LAST SHOP'),
      bankrupt: parsed.gold < 0 || !!parsed.bankrupt,
      ended: parsed.gold < 0 || !!parsed.ended,
      endless,day:int(parsed.day,1,1,endless?Number.MAX_SAFE_INTEGER:30), region:int(parsed.region,0,0,3), gold:int(parsed.gold,2500,-Number.MAX_SAFE_INTEGER,endless?Number.MAX_SAFE_INTEGER:100000000),
      eye:parsed.eye===true?4:int(parsed.eye,0,0,4),carryLevel:int(parsed.carryLevel,0,0,endless?10:5),
      speed:int(parsed.speed,0,0,endless?10:5), smith:int(parsed.smith,0,0,endless?8:4), haggle:int(parsed.haggle,0,0,endless?10:5),
      dailyVisitors:int(parsed.dailyVisitors,0), totalVisitors:int(parsed.totalVisitors,Object.values(parsed.seen||{}).reduce((n,v)=>n+(Number.isFinite(v)?Math.max(0,v):0),0),0,Number.MAX_SAFE_INTEGER),
      rescueEvent:parsed.rescueEvent&&Number.isFinite(parsed.rescueEvent.amount)&&parsed.rescueEvent.amount>0?parsed.rescueEvent:null,
      firstGift:!!(parsed.firstGift||parsed.rescueUsed||parsed.rescueTickets>0),
      rent: rentFor(parsed.day, int(parsed.region,0,0,3)),
      pendingOffers:Array.isArray(parsed.pendingOffers)?parsed.pendingOffers.filter(x=>x&&Number.isFinite(x.market)&&x.market>0&&Number.isInteger(x.quantity)&&x.quantity>0&&Object.hasOwn(lootNames,x.id)):[],
      orders:Array.isArray(parsed.orders)?parsed.orders.filter(o=>o&&catalog.some(x=>x.id===o.id)&&Number.isInteger(o.day)):[],
      designs:{...cleanDesigns(parsed.designs),...readLibrary().designs},
      party:Array.isArray(parsed.party)?parsed.party.filter(h=>h&&!h.poor&&Number.isFinite(h.hp)&&Number.isFinite(h.atk)).slice(0,6).map(h=>h.i===11&&!h.innate?memberFor(h,h):h):[],
      bossWins: parsed.bossWins ?? 0,
      firstBossCleared:firstBossClearedFromSave(parsed),
      bossCycle:BOSS_INTERVAL,firstBossPending:!firstBossClearedFromSave(parsed)&&(!!parsed.firstBossPending||parsed.bossCycle!==4&&parsed.bossCycle!==BOSS_INTERVAL&&(parsed.day>4&&parsed.day<7||parsed.day===7&&!parsed.dayResult||parsed.day===4&&!!parsed.dayResult)),
      oldTalkDay:firstBossClearedFromSave(parsed)?(parsed.oldTalkDay??null):null,
      items: catalog.map((i) => ({
        ...i,
        stock: int(parsed.items.find((j) => j?.id === i.id)?.stock,i.stock),
      })),
      usedItems:normalizeUsed(parsed.usedItems),
      lootItems: normalizeLoot(Array.isArray(parsed.lootItems) ? parsed.lootItems : [], parsed.day),
      rating: Number.isFinite(parsed.rating)?clamp(parsed.rating,0,5):3.5,
      equipment:Object.fromEntries(Object.entries(parsed.equipment||{}).filter(([slot,id])=>catalog.some(x=>x.id===id&&gearSlot(x)===slot))),
      parcelOrders:Array.isArray(parsed.parcelOrders)?parsed.parcelOrders.filter(o=>o&&catalog.some(x=>x.id===o.id)&&Number.isSafeInteger(o.qty)&&o.qty>0&&o.qty<=99&&Number.isInteger(o.day)):[],
      couponUsedDays:Array.isArray(parsed.couponUsedDays)?parsed.couponUsedDays.filter(Number.isInteger):[],
      cityVisited:!!parsed.cityVisited,
      tunnelFund:int(parsed.tunnelFund,0,0,500),
      tunnelOpen:!!parsed.tunnelOpen||int(parsed.tunnelFund,0,0,500)>=500,
    }
  } catch {
    return null
  }
}

function store(state,endless=false) {
  try { localStorage.setItem(endless?ENDLESS_KEY:KEY, JSON.stringify(state)); if(endless)return true; try{document.cookie='lastshop_v5=; Max-Age=0; Path=/; SameSite=Lax'}catch{}; return true } catch {}
  if(endless)return false;
  try { const compact=encodeURIComponent(JSON.stringify({...state,items:state.items.map(({id,stock})=>({id,stock}))})); if(compact.length>3700)return false; document.cookie='lastshop_v5='+compact+'; Max-Age=31536000; Path=/; SameSite=Lax'; return document.cookie.includes('lastshop_v5='+compact) } catch {return false}
}

const preferenceLabel = {"icon-sword":"검","icon-shield":"방패","icon-armor":"갑옷","icon-potion-red":"회복 포션","icon-potion-blue":"마나 포션","icon-staff":"마법 지팡이","icon-book":"마법 책","icon-shuriken":"수리검","icon-talisman":"부적","icon-mace":"철퇴","icon-ticket":"매직 패스","icon-pizza":"피자","icon-banana":"바나나"};
const likes = acceptsItem;
const unlockedItem=unlocked;
const preferenceText=h=>(h.preferenceElement?elementNames[h.preferenceElement]+'의 ':'')+(h.preferenceGrade?h.preferenceGrade+'의 ':'')+(preferenceLabel[h.preference]||'장비');
const lineFor=(hero,item,ok)=>{
  if(hero?.monster)return ok?hero.name+' 마을에 돌아가서 잘 쓸게!':'다음 밤에 다시 올게.'
  if(hero?.pig)return ok?'잘 먹겠습니다!':'배고파요…';
  if(hero?.personality==='바나나') return ok ? '바나나! 바나나 바나나!' : '바나나… 바나나.'
  if(!ok) return hero?.poor ? '다음엔 꼭 갚을게요…' : '흥, 다른 상점을 가보지.'
  if(hero?.poor) return '감사합니다!'
  const t=hero?.personality
  if(t==='까다로움') return '음, 디자인이 별로군! 그래도 이걸로 하지.'
  if(t==='성급함') return '좋아! 빨리빨리 챙겨 갈게!'
  if(t==='부유함') return '음, 마음에 들어. 값은 상관없어.'
  if(t==='느긋함') return '천천히 둘러봤는데 꽤 괜찮네.'
  if(t==='구두쇠') return '딱 필요한 만큼만 사겠어.'
  if(t==='수집가') return '오, 수집 목록에 넣을 만한 물건이군.'
  if(t==='겁쟁이') return '위험하진 않겠지…? 이걸로 할게.'
  if(t==='친절함') return '고마워요! 좋은 거래였어요.'
  if(t==='허세쟁이') return '흥, 이 정도면 내 품격에 맞는군.'
  return '좋아, 이걸로 부탁하지.'
};

const names = ['레온', '카일', '루카', '에단', '노아', '로웬', '아서', '세라', '미카', '테오', '이리스', '바나나']
const personalities = [
  ['일반적', 50, 1],
  ['느긋함', 90, 1],
  ['성급함', 25, 0.95],
  ['부유함', 40, 1.4],
  ['구두쇠', 60, 0.75],
  ['까다로움', 35, 1.1],
  ['수집가', 55, 1.05],
  ['겁쟁이', 45, 0.9],
  ['친절함', 70, 1.0],
  ['허세쟁이', 30, 1.2],
]
const traitInfo = {
  일반적: '대기 50초. 기본 소지금과 일반적인 가격 협상.',
  느긋함: '대기 90초. 기본 소지금과 일반적인 가격 협상.',
  성급함: '대기 25초. 기본 소지금의 95%.',
  부유함: '대기 40초. 기본 소지금의 140%.',
  구두쇠: '대기 60초. 기본 소지금의 75%, 가격 허용 배율 0.12 감소.',
  까다로움: '대기 35초. 기본 소지금의 110%.',
  수집가: '대기 55초. 희귀한 종류를 좋아하고 보통보다 조금 더 지불합니다.',
  겁쟁이: '대기 45초. 소지금이 적고 전투용보다는 안전한 물건을 선호합니다.',
  친절함: '대기 70초. 평균적인 소지금, 거래 성공 시 호평을 남기기 쉽습니다.',
  허세쟁이: '대기 30초. 소지금이 많고 비싼 물건을 선호합니다.',
  바나나: '대기 100초. 기본 소지금의 150%. 아무 상품이나 구매하면 평판 +6%p, 바나나 구매 시 +10%p. 가격 허용 범위도 넓습니다.',
  거지: '무료 증정을 요청합니다. 첫 증정은 파산 구제 1회 보장. 이후 숨은 부자에게 증정 시 10% 확률로 추가 구제 기회 획득.',
}



function makeVisitor(rating, tier=1, region=0, day=1, x=200, enemyElement="",regionSince=1) {
  const rosterCount = 12
  const demand = chooseJobDemand(day,region,regionSince)
  const pig=region===1&&day>19&&day>regionSince&&Math.random()<.16
  const i = pig?6:demand?.i ?? 11
  const banana = i===rosterCount-1
  const p = banana ? ['바나나', 100, 1.5] : personalities[Math.floor(Math.random() * personalities.length)]
  const poor=banana||pig?false:Math.random()<POOR_CHANCE, richRoll=Math.random();
  const regionBoost = 1 + region * 0.45
  const baseGold = Math.round((180 + Math.random() * 100) * (0.6 + rating * 0.16) * p[2] * regionBoost)

  const step = poor ? 4 : p[0]==='성급함' ? 6.6 : p[0]==='느긋함' ? 2.6 : p[0]==='부유함' ? 5 : p[0]==='겁쟁이' ? 4.8 : p[0]==='허세쟁이' ? 5.2 : p[0]==='바나나' ? 4.4 : 4
  const preference=pig?'icon-pizza':demand?.icon||'icon-banana'
  const uid=globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)
  return {
    uid,x,pig,region,job:pig?'돼지 주민':poor?'거지':JOBS[i],oldItem:poor||banana||pig?null:makeUsed(uid,preference,region),
    i,
    name: pig?'돼지':names[i]||`손님${i+1}`,
    personality: pig?'배고픔':poor?'거지':p[0], poor, richRoll, rescueRoll:Math.random(), step, banana,
    preference, preferenceGrade:region>0&&canEnchant({icon:preference})?regionGrade(region):'', preferenceElement:poor||banana?'':desiredElement(preference,day,enemyElement),
    max: p[1] * 1600,
    left: p[1] * 1600,
    gold: poor?35:Math.round(baseGold*(1+.38*(tier-1))), richGold:Math.round(baseGold*3*(1+.38*(tier-1))),
    y: 272,
    phase: 'enter',
  }
}



function VisitorSprite({hero,mood}){
  const waiting=hero.phase==='wait'
  const dir=hero.phase==='enter'?'back':'front'
  const pose=walkPose(null,dir,waiting?0:stepPhase(Math.abs(hero.y-178)))
  const src=waiting&&!hero.poor&&!hero.pig&&!hero.monster?art(`hero-${hero.i}-${mood}-0`):heroSprite(hero,dir,pose.frame)
  const mirror=pose.mirrorFeet&&!hero.monster&&!hero.pig
  return <>
    <img className="sprite" src={src} alt="용사" style={mirror?{clipPath:'inset(0 0 13% 0)'}:undefined}/>
    {mirror&&<img className="sprite" src={src} alt="" style={{clipPath:'inset(87% 0 0 0)',transform:'translate(-50%,-100%) scaleX(-1)'}}/>}
  </>
}

function heroSprite(hero, dir = 'front', frame = 0) {
  if (!hero) return ''
  if(hero.monster)return art(['minion-0','guest-imp','guest-slime'][Math.abs(hero.i||0)%3]);if(hero.pig)return art('pig-0');if(hero.poor)return art(`poor-${dir}-${frame}`)
  if (dir === 'back') return art(`hero-${hero.i}-back-${frame}`)
  if (dir === 'side') return art(`hero-${hero.i}-1-${frame}`)
  return art(`hero-${hero.i}-0-${frame}`)
}

function merchantSprite(dir='front',frame=0,a,face){return customAvatarURL(a,dir,frame,face)||art(avatarAsset(a,dir==='left'||dir==='right'?'side':dir,frame))}

function CityLife({room,region}){const life=cityLife(room,region);return <>
 {life.buildings.map(b=><div key={b.name} className={'town-building life-building '+(room==='city'?'modern-building':'')} style={{left:b.x,top:b.y,width:b.w,height:b.h}}><div className="town-roof"/><b>{b.name}</b><span>{b.sub}</span><div className="town-door"/></div>)}
 {life.people.filter(n=>!isMobile(room,region,n.name)).map(n=><div key={n.name} className="life-npc" style={{left:n.x,top:n.y}}><span className="life-npc-name">{n.name} · E</span><img src={art(n.sprite)} alt={n.name}/></div>)}
 </>}
function WanderingResidents({people,appearance}){return <>{people.map(n=><div className={'life-npc wandering-npc '+(n.moving?'walking':'')} key={n.name} style={{left:n.x,top:n.y}}><span className='life-npc-name'>{n.name} · E</span>{<img style={{transform:n.flip?'scaleX(-1)':undefined}} src={n.mirror?merchantSprite(n.moving?'side':'front',n.frame,appearance):art(n.moving&&(n.sprite?.startsWith('hero-')||n.sprite?.startsWith('resident652-'))?n.sprite.replace(/-0-0$/,`-1-${n.frame}`):n.sprite)} alt={n.name}/>}</div>)}</>}
function PlayerSprite({player,state}){
  const count=carriedCount(state)
  return <>
    <MerchantSprite player={player} state={state}/>
    {count>0 && <span className="parcel-count" style={{left:player.x,top:player.y}}><i aria-hidden="true"/>×{count}</span>}
  </>
}
function MerchantSprite({player,state}){const customSide=state.appearance?.frames&&state.appearance?.costume!=='banana'&&player.dir==='side';const style={left:player.x,top:player.y,transform:`translate(-50%,-100%) scaleX(${player.flip&&(!customSide||state.demonEquipped)?-1:1})`};const weapon=state.items.find(x=>x.id===state.equipment?.weapon);
  const pose=walkPose(state.appearance,player.dir,player.frame)
  const sprite=merchantSprite(customSide?(player.flip?'left':'right'):player.dir,pose.frame,state.appearance)
  return state.demonEquipped?<DemonArmor className="sprite demon-world" style={style} dir={player.dir}/>:<>
    <img className="sprite" style={pose.mirrorFeet?{...style,clipPath:'inset(0 0 13% 0)'}:style} src={sprite} alt="상점주인"/>
    {pose.mirrorFeet && <img className="sprite" style={{...style,clipPath:'inset(87% 0 0 0)',transform:style.transform+' scaleX(-1)'}} src={sprite} alt=""/>}
    {weapon&&<span className='player-equipped' style={{left:player.x+9,top:player.y-17}}><Icon item={weapon} designs={state.designs}/></span>}</>}

function Icon({ item, designs }) {
  if(designs?.[item.id])return <CharacterArt pixels={designs[item.id]}/>;
  return <span className={`item-icon ${item.icon} ${item.icon==='icon-warblade'?'icon-sword':item.icon==='icon-ward'?'icon-shield':''}`} style={{ '--blade': item.id === 1 ? '#8ee5ff' : '#c5cbd7' }} />
}

function Shelf({ items, type, title, designs, left }) {
  const list = items
    .filter((x) => x.type === type && x.stock > 0)
    .sort((a, b) => b.price - a.price)
    .slice(0, 5)
  return (
    <div className={`shelf ${type}`} style={{left}}>
      <b className="plaque">{title}</b>
      <div className="slots">
        {Array.from({ length: 5 }).map((_, i) => (
          <div className="slot" key={i} title={list[i]?.name || '빈 액자'}>
            {list[i] && (
              <>
                <Icon item={list[i]} designs={designs}/>
                <small>{list[i].stock}</small>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function LootIcon({ id }) {
  return <span className={`loot-icon loot-${id}`} />
}

function ForestBorder(){const points=[];
 for(let x=19,i=0;x<720;x+=33,i++){if(Math.abs(x-360)>88)points.push([x,35+(i*13%17),.8+(i%4)*.11]);if(Math.abs(x-360)>85)points.push([x,483+(i%3)*5,.63+(i%4)*.07])}
 for(let y=75,i=0;y<445;y+=31,i++){points.push([9+(i%2)*5,y,.75+(i%3)*.13],[711-(i%2)*5,y+8,.78+(i%4)*.1])}
 return <div className="forest-border" aria-hidden="true">{points.map(([x,y,z],i)=><img key={i} src={art('forest-tree')} style={{left:x,top:y,transform:'translate(-50%,-100%) scale('+z+')'}}/>)}</div>}

function ForestRoad({revealed,rear}){const trees=[];for(let y=48;y<=152;y+=34)for(let x=16;x<480;x+=37){if(Math.abs(x-240)<39||rear&&Math.abs(x-390)<30)continue;trees.push([x,y])}for(let y=268;y<=320;y+=30)for(let x=16;x<480;x+=37){if(revealed&&Math.abs(x-240)<39)continue;trees.push([x,y])}return <div className="forest-road" aria-hidden="true"><div className="east-west-road"/><div className="village-road"/>{rear&&<div className="rear-forest-road"/>}{revealed&&<><div className="hidden-city-road"/><div className="road-tracks"/></>}{trees.map(([x,y],i)=><img key={i} src={art('forest-tree')} style={{left:x,top:y,transform:`translate(-50%,-100%) scale(${i%4===0?1.13:.93})`}}/>)}</div>}

export default function App() {
  const [storyData,setStoryData]=useState(load)
  const [practice,setPractice]=useState(null)
  const [endlessData,setEndlessData]=useState(()=>load(true))
  const [mode,setMode]=useState('story'),[newMode,setNewMode]=useState('story')
  const [records,setRecords]=useState(readRecords)
  const endless=mode==='endless'
  const tutorial=practice!==null
  const data=tutorial?practice:endless?endlessData:storyData
  const setData=update=>tutorial?setPractice(s=>{if(!s)return s;const next=typeof update==='function'?update(s):update;return next===s?s:{...next,gold:1000000000}}):endless?setEndlessData(update):setStoryData(s=>trackAction(s,typeof update==='function'?update(s):update))
  const [archive,setArchive]=useState(()=>{try{return Object.fromEntries(Object.entries(JSON.parse(localStorage.getItem("lastshop_archive"))||{}).filter(([k])=>ENDINGS.some(([id])=>k===id)))}catch{return {}}}); const [hint,setHint]=useState(null);const [badges,setBadges]=useState(()=>{try{return JSON.parse(localStorage.getItem("lastshop_achievements"))||{}}catch{return {}}});const [decor,setDecor]=useState(()=>{try{return JSON.parse(localStorage.getItem("lastshop_decor"))||{}}catch{return {}}});const [achievementToast,setAchievementToast]=useState([]); const [cart,setCart]=useState({}); const [coupon,setCoupon]=useState(false); const [guardPhase,setGuardPhase]=useState(0)
  const [custom,setCustom]=useState({hair:0,shirt:0,skin:0}); const [playerName,setPlayerName]=useState(''); const [shopName,setShopName]=useState(''); const [visitRegion,setVisitRegion]=useState(null); const [tab,setTab]=useState('전체'); const [designId,setDesignId]=useState(3)
  const [dealerIndex,setDealerIndex]=useState(0)
  const [officialIndex,setOfficialIndex]=useState(0)
  const lootLock=useRef(false)
  const tradeLock=useRef(false), resultLock=useRef(false), dayLock=useRef(false)
  const [screen, setScreen] = useState('menu')
  const [modal, setModal] = useState('')
  const [room, setRoom] = useState('shop')
  const [player, setPlayer] = useState({ x: 200, y: 118, dir: 'front', flip: false, frame: 0 })
  const [visitors,setVisitors]=useState([])
  const visitorsRef=useRef([])
  const [activeId,setActiveId]=useState(null)
  const [buyOld,setBuyOld]=useState(false)
  function updateVisitors(next){visitorsRef.current=next;setVisitors(next)}
  const hero=visitors.find(v=>v.uid===activeId)||null
  const waitingVisitors=visitors.filter(v=>v.phase==='wait')
  const hasVisitors=visitors.length>0
  const [itemId, setItemId] = useState(1)
  const [price, setPrice] = useState(240)
  const [note, setNote] = useState('')
  const [toast,setToast]=useState(null)
  const [saveError,setSaveError]=useState(false)
  function announce(message){setToast({message,id:Date.now()})}
  useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(null),2700);return()=>clearTimeout(t)},[toast])
  const [dawn,setDawn]=useState(null)
  useEffect(()=>{if(!dawn)return;const t=setTimeout(()=>setDawn(null),2200);return()=>clearTimeout(t)},[dawn])
  const [scale, setScale] = useState(1)
  const [zoom, setZoom] = useState('auto')
  const [bananaStage,setBananaStage]=useState(0)
  const [replayId,setReplayId]=useState(null)
  const [endingSeen,setEndingSeen]=useState(null)
  const [endingVisit,setEndingVisit]=useState(null)
  const [replayRepeated,setReplayRepeated]=useState(false)
  const [townSpeaker,setTownSpeaker]=useState(null);const [residentTick,setResidentTick]=useState(0)
  const [facility,setFacility]=useState(null)
  const [battleEffects,setBattleEffects]=useState(()=>{try{return localStorage.getItem("lastshop_fx")!=="off"}catch{return true}})
  const [keybind,setKeybind]=useState(()=>{try{return cleanKeys(JSON.parse(localStorage.getItem('lastshop_keys')||'null'))}catch{return {...DEFAULT_KEYS}}}); const [debugCode,setDebugCode]=useState(''),[debugMessage,setDebugMessage]=useState(''); const debugLock=useRef(false); useEffect(()=>{try{localStorage.setItem('lastshop_keys',JSON.stringify(keybind))}catch{}},[keybind]);
  const [bindingAction,setBindingAction]=useState(null),[bindingNotice,setBindingNotice]=useState('');
  useEffect(()=>{if(modal!=='settings'){setBindingAction(null);return}if(!bindingAction)return;
    const capture=e=>{e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;const k=e.key.toLowerCase();
      if(k==='escape'){setBindingAction(null);return}
      if(!KEY_OPTIONS.includes(k)){setBindingNotice('지원하지 않는 키 · 다시 입력');return}
      if(Object.entries(keybind).some(([a,v])=>a!==bindingAction&&v===k)){setBindingNotice('이미 사용 중 · 다른 키 입력');return}
      setKeybind(old=>({...old,[bindingAction]:k}));keys.current.clear();setBindingAction(null)};
    window.addEventListener('keydown',capture,true);return()=>window.removeEventListener('keydown',capture,true)
  },[modal,bindingAction,keybind]);
  const [endingAuto,setEndingAuto]=useState(()=>{try{return localStorage.getItem('lastshop_ending_auto')!=='off'}catch{return true}}); const [volume,setVolume]=useState(()=>{try{const v=localStorage.getItem('lastshop_volume');return v===null?100:Math.max(0,Math.min(100,Number(v)||0))}catch{return 100}}); useEffect(()=>{try{localStorage.setItem('lastshop_ending_auto',endingAuto?'on':'off');localStorage.setItem('lastshop_volume',String(volume))}catch{};setGameVolume(volume/100)},[endingAuto,volume]);
  const [battleSound,setBattleSound]=useState(()=>{try{return localStorage.getItem('lastshop_sound')!=='off'}catch{return true}})
  useEffect(()=>{try{localStorage.setItem('lastshop_sound',battleSound?'on':'off')}catch{};setGameAudioEnabled(battleSound);if(!battleSound)return;const unlock=()=>{enableBattleAudio();setGameAudioEnabled(true)};window.addEventListener('pointerdown',unlock);window.addEventListener('keydown',unlock);return()=>{window.removeEventListener('pointerdown',unlock);window.removeEventListener('keydown',unlock)}},[battleSound])
  function toggleSound(){if(!battleSound)enableBattleAudio();setGameAudioEnabled(!battleSound);setBattleSound(v=>!v)}
  useEffect(()=>{try{localStorage.setItem("lastshop_fx",battleEffects?"on":"off")}catch{}},[battleEffects])
  const [castleRear,setCastleRear]=useState(false)
  const [unlockNotice,setUnlockNotice]=useState(null)
  const unlockPrev=useRef(null)
  const [designOpen,setDesignOpen]=useState(false)
  const [designLibrary,setDesignLibrary]=useState(()=>{const lib=readLibrary();return {...lib,designs:{...cleanDesigns(storyData?.designs),...cleanDesigns(endlessData?.designs),...lib.designs}}})
  useEffect(()=>{writeLibrary(designLibrary)},[designLibrary]);
  function commitDesign(id,pixels){if(!validPixels(pixels))return;const design=[...pixels];if(!tutorial){const next={...designLibrary,designs:{...designLibrary.designs,[id]:design}};setDesignLibrary(next);writeLibrary(next);setStoryData(s=>s?{...s,designs:{...s.designs,[id]:design}}:s);setEndlessData(s=>s?{...s,designs:{...s.designs,[id]:design}}:s)}else setData(s=>({...s,designs:{...s.designs,[id]:design}}));announce('디자인 저장 완료')}
  const [guestArrival,setGuestArrival]=useState(0)
  const [skipBattle,setSkipBattle]=useState(false)
  const coolRef=useRef(3000)
  function setCool(n){coolRef.current=n}
  const [battle, setBattle] = useState(null)
  const [battleReady,setBattleReady]=useState(false)
  useEffect(()=>{setBattleReady(false);if(!battle?.done)return;const timer=setTimeout(()=>setBattleReady(true),skipBattle?0:950);return()=>clearTimeout(timer)},[battle,skipBattle])
  const [lootQueue, setLootQueue] = useState([])
  const [lootOffer, setLootOffer] = useState(null)
  const [lootPrice, setLootPrice] = useState(0)
  const [lootPatience, setLootPatience] = useState(100)
  const [lootQty, setLootQty] = useState(1)
  const [lastBattleWon, setLastBattleWon] = useState(false)
  const [pendingTeam, setPendingTeam] = useState([])
  const view = useRef(null)
  const keys = useRef(new Set()); const portalGate=useRef({room:null,blocked:false})

  const state = data || fresh()
  const townRegion=visitRegion??(state.region||0), atHome=townRegion===(state.region||0), oldTown=townRegion===0; const weddingRegion=state.wedding?.region??state.region??0; const viewedWedding=weddingFor(state,townRegion);
  const story64=!tutorial&&!endless; const w64=world(state);const rest64=story64&&isRest(state.day)&&state.day<30;const tradingNight64=story64&&nightOpen(state);
  const late64=story64&&isLateDay(state),purchase64=story64&&canPurchase(state);
  const restContext=useRef(null);restContext.current={away:!!w64.exploring||w64.location!==w64.home||!['shop','warehouse','deliveryYard'].includes(room)||modal==='world64',paused:!!dawn||decisionDue(state)||state.day>=8&&!w64.choice};
  useEffect(()=>{if(screen!=='shop'||!data||!rest64||state.ended)return;
    const timer=setInterval(()=>{if(document.hidden||restContext.current.paused)return;setData(s=>s.day!==state.day?s:weekendTick(s,restContext.current.away,x=>restAdvance(x,ageLoot)))},1000);
    return()=>clearInterval(timer)
  },[screen,!!data,rest64,state.ended,state.day]);
  useEffect(()=>{if(late64&&screen==='shop'){
    setRoom('shop');setModal('');keys.current.clear()
    setPlayer({x:200,y:118,dir:'front',frame:0})
    announce('개점 시간 지각 · 상점 복귀 · 오늘 영업 불가 · 명성 -15%p')
  }},[late64,state.day,screen]);
  const regularBoss = bossFor(state.day, state.patternSeed,endless,state.region)
  const boss=w64.choice==='monster'?{...regularBoss,name:regularBoss.isBoss?'왕국 기사단장':'왕국 수비대',isKingdom:true}:regularBoss
  const eid=endingId(state), endEntry=ENDINGS.find(x=>x[0]===eid)||ENDINGS[1];const quote=cartQuote(state,cart,coupon),call=phoneOffer(state);
  useEffect(()=>{if(screen!=='shop'||!data?.ended||endless&&data.bankrupt){if(endingVisit)setEndingVisit(null);return}if(tutorial&&eid!=='tutorial')return;const presentation=endingPresentation(endingVisit,eid,archive);if(presentation!==endingVisit)setEndingVisit(presentation);if(archive[eid])return;const next={...archive,[eid]:{day:data.day,playerName:data.playerName,shopName:data.shopName,appearance:data.appearance,region:data.region,photo:eid}};setArchive(next);try{localStorage.setItem("lastshop_archive",JSON.stringify(next))}catch{}},[screen,data?.ended,eid,archive,tutorial,endless,endingVisit]);
  const repeatedEnding=endingVisit?.id===eid&&endingVisit.repeat;
  function resumeRepeatedEnding(){if(!mayContinueEnding(state,eid,repeatedEnding))return;setData(s=>continueEnding(s,eid,repeatedEnding));setEndingSeen(null);setEndingVisit(null);setBattle(null);setModal('');setVisitRegion(null);setCastleRear(false);setRoom('shop');setPlayer({x:200,y:118,dir:'front',frame:0});keys.current.clear();resultLock.current=false;dayLock.current=false;announce('이미 발견한 엔딩 · 영업을 계속합니다.')}
  useEffect(()=>{if(tutorial)return;const ids=earned(screen==='shop'&&data?data:{},archive,ENDINGS,badges);if(!ids.length)return;const next={...badges,...Object.fromEntries(ids.map(id=>[id,{day:data?.day||0}]))};setBadges(next);try{localStorage.setItem('lastshop_achievements',JSON.stringify(next))}catch{}setAchievementToast(old=>[...old,...ids])},[data,archive,badges,tutorial,screen]);
  useEffect(()=>{if(!achievementToast.length||dawn||state.rescueEvent||unlockNotice)return;const t=setTimeout(()=>setAchievementToast(q=>q.slice(1)),6000);return()=>clearTimeout(t)},[achievementToast,dawn,state.rescueEvent,unlockNotice]);
  useEffect(()=>{try{localStorage.setItem('lastshop_decor',JSON.stringify(decor))}catch{}},[decor]);
  useEffect(()=>{if(achievementToast[0]&&battleSound&&!dawn&&!state.rescueEvent&&!unlockNotice)playAchievementSound()},[achievementToast[0],battleSound,dawn,state.rescueEvent,unlockNotice]);
  function recordStory(id){setArchive(a=>{if(a[id])return a;const next={...a,[id]:{day:state.day,playerName:state.playerName,shopName:state.shopName,appearance:state.appearance,region:state.region,photo:id}};try{localStorage.setItem('lastshop_archive',JSON.stringify(next))}catch{}return next})}
  useEffect(()=>{if(screen==='shop'&&data?.partner?.status==='preparing'&&!partnerActive(data)){setData(expirePartner);announce('용사: 나 혼자 가겠어! · 이후 소식이 끊겼다.')}},[screen,data?.day,data?.partner?.status]);
  useEffect(()=>{if(screen!=='shop'||!data?.ended){setEndingSeen(null);setReplayRepeated(false)}},[data?.ended,screen]);
  const trueReady=ENDINGS.filter(e=>e[0]!=='trueShop').every(e=>archive[e[0]]);
  function specialEnd(id){if(tutorial||endless||state.ended)return;setData(s=>finishEnding(s,id));setModal('ending');setBattle(null);keys.current.clear()}
  useEffect(()=>{if(room!=="castle"||modal)return;const t=setInterval(()=>setGuardPhase(v=>(v+1)%6),900);return()=>clearInterval(t)},[room,modal]);
  const rescueEvent=state.rescueEvent
  const rescuing=!!rescueEvent
  const [rescueElapsed,setRescueElapsed]=useState(0)
  useEffect(()=>{
    if(screen!=='shop'||!rescueEvent||dawn)return
    setRoom('shop');setModal('');setActiveId(null);keys.current.clear();updateVisitors([])
    setPlayer({x:200,y:118,dir:'front',flip:false,frame:0});setRescueElapsed(0)
    const began=Date.now();let shown=false
    const timer=setInterval(()=>{
      const elapsed=Date.now()-began;setRescueElapsed(elapsed)
      if(elapsed>=1500&&!shown){shown=true;setNote('은혜를 기억한 손님이 자리세를 대신 내주었습니다.')}
      if(elapsed>=5200){clearInterval(timer);setData(s=>s.rescueEvent===rescueEvent?{...s,rescueEvent:null}:s)}
    },80)
    return ()=>clearInterval(timer)
  },[screen,rescueEvent,dawn])
  const furniture=shopLayout(w64.furniture)
  const productRegion=shopRegion(state), marketRegion=visitRegion??productRegion
  const fieldTrade=story64&&scattered(state)
  const dealerCount=fieldTrade?dealers67.length:Math.min(4,1+Math.floor((state.day-1)/3))
  const dealerSpots=[
    {x:104,y:66,name:'장비 상인'},
    {x:270,y:66,name:'포션 상인'},
    {x:104,y:177,name:'마법 장비 상인'},
    {x:270,y:177,name:'특급 상인'},
  ]
  const dealers=dealerSpots.slice(0,dealerCount).map((d,i)=>({...d,i}))
  const tunnelReady=fieldTrade?connected(state).length>0:!!state.tunnelOpen||(state.tunnelFund||0)>=500
  const dealerSeed=state.patternSeed+dealerIndex
  const merchant=fieldTrade?dealers67[dealerIndex]:null
  function openMerchant(d){
    if(!d)return
    setDealerIndex(d.index);setTab('전체');keys.current.clear();setModal('dealer')
  }
  const dealerGoods=merchant?dealerStock(state,merchant):dealerGoodsFor(state.day,marketRegion,dealerIndex,dealerCount,true)
  const available = state.items.filter((x) => x.stock > 0 && regionAllows(x,productRegion) && (unlockedItem(x,state.day,productRegion)))
  const filtered = xs=>xs.filter(x=>tab==='전체'||weaponGroup(x)===tab);
  const chosen = filtered(available).find(x=>x.id===itemId)
  const extra=bundleQuote(state,hero,chosen,price)
  const ratingPercent = Math.round(state.rating * 20)
  const rank =
    ratingPercent >= 90
      ? '전설의 상점'
      : ratingPercent >= 70
        ? '신뢰받는 상점'
        : ratingPercent >= 50
          ? '평범한 상점'
          : ratingPercent >= 30
            ? '불친절한 상점'
            : '기피하는 상점'
  const skillPoints = skillBalance(state)
  const patiencePercent = hero ? patiencePct(hero) : 0
  const mood = patiencePercent > 60 ? 0 : patiencePercent > 30 ? 1 : 2
  const unlockedModes=!!archive.tutorial
  const canContinue = unlockedModes&&Boolean(storyData)
  const goldLabel=tutorial?'∞':state.gold
  const guideSteps=story64?goals(state):[]
  const goal=guideSteps.find(([key])=>!state.guide67?.[key])
  useEffect(()=>{
    if(story64&&screen==='shop'&&room==='shop'&&!modal&&!state.guide67?.walk&&keys.current.size&&(player.x!==200||player.y!==118))
      setData(s=>learned(s,'walk'))
  },[screen,room,modal,story64,player.x,player.y,state.guide67?.walk])
  const trainingSteps=[['이동하기','WASD 또는 방향키를 눌러 움직여 보세요.',state.tutorialMoved],['게시판 확인','오른쪽 위 마왕 게시판 앞에서 E키를 누르세요.',state.tutorialBoard],['재고 확인','왼쪽 문으로 걸어 들어가 창고 왼쪽 위 재고 상자 E. ESC로 닫고 아래 출구로 걸어 복귀하세요.',state.tutorialStock],['첫 판매','카운터에서 손님을 기다렸다가 E. 선호 상품을 선택하고 가격을 조절하여 판매하세요.',state.soldCount>0],['공략 체험','손님이 떠나면 영업 종료 · 공략 시작을 누르고 결과를 확인하세요.',state.dayResult==='win'],['밤의 마을','카운터 옆 통로를 지나 상점 아래 입구로 걸어 마을로 나가세요. 전리품 매입 제안은 먼저 정산하세요.',state.tutorialTown],['상품 구매','마을 왼쪽 위 공식 상회 문으로 걸어 진입 → 무기 또는 방어구 상인 앞 E → 즉시 구매 또는 배송 주문.',state.tutorialBought],['하루 마무리','상단의 다음 날로 버튼을 눌러 자리세를 정산하고 튜토리얼을 완료하세요.',state.ended&&state.endingId==='tutorial']]
  const trainingReady=!!(state.tutorialMoved&&state.tutorialBoard&&state.tutorialStock&&state.soldCount>0)
  useEffect(()=>{if(screen==='shop'&&!tutorial&&!endless&&!state.ended&&!modal&&!dawn&&state.mysteryOrder?.day===state.day-1&&bossDay(state.day)){setModal('bossReveal')}},[screen,tutorial,endless,state.day,state.mysteryOrder,state.ended,modal,dawn]);
  const trainingFinish=trainingReady&&state.dayResult==='win'&&state.tutorialTown&&state.tutorialBought
  const trainingCurrent=trainingSteps.findIndex(x=>!x[2])
  useEffect(()=>{if(tutorial&&screen==='shop'&&!state.tutorialMoved&&(player.x!==200||player.y!==118))setData(s=>({...s,tutorialMoved:true}))},[tutorial,screen,player.x,player.y,state.tutorialMoved])
  const oldWomanAvailable=canMeetOldWoman(state)
  const guestHours=story64 && screen==='shop' && room==='shop' && specialGuestHours(state)
  const night=(!!state.dayResult&&!state.pendingOffers?.length)||rest64
  const daylight64=rest64&&restSeconds(state)<300
  const proposal=story64&&decisionDue(state)
  const bananaVisit=proposal&&w64.kingDeclined&&(state.day>5||!!state.dayResult)&&!state.pendingOffers?.length
  const timedNight=!bananaVisit&&screen==='shop'&&!tutorial&&night&&!rest64&&!late64&&!state.ended&&!dawn&&!battle&&!rescuing
  useEffect(()=>{
    if(!timedNight)return
    const timer=setInterval(()=>{if(!document.hidden)setData(s=>workTick(s,state.day))},1000)
    return ()=>clearInterval(timer)
  },[timedNight,state.day,mode])
  useEffect(()=>{
    if(!timedNight||workSeconds(state)<NIGHT_SECONDS||(!!state.wedding&&!state.wedding.attended)||dayLock.current||(!endless&&departureDue(state)))return
    if(tradingNight64||hasVisitors){
      updateVisitors([]);setActiveId(null);setModal('')
      setData(s=>changeWorld(s,{nightClosed:s.day}))
      return
    }
    finalizeDay(state.dayResult==='win')
  },[timedNight,state.day,workSeconds(state),state.wedding?.attended,tradingNight64,hasVisitors,modal])
  useEffect(()=>{if(!story64||screen!=='shop'||state.ended||modal||dawn||rescuing||lootOffer||battle||hasVisitors)return;
    if(nightShouldStart(state)){setRoom('shop');setPlayer({x:200,y:118,dir:'front',frame:0});setCool(500);setData(s=>nightShouldStart(s)?changeWorld(s,{nightDay:s.day,nightArrivals:0}):s);setNote('공략 정산 완료 · 몬스터 영업 시작');}
    else if(nightShouldClose(state,visitors.length)){setData(s=>nightShouldClose(s,0)?changeWorld(s,{nightClosed:s.day}):s);setNote('모든 판매 완료 · 마을과 시장에서 재고를 구매하세요.');}
  },[story64,screen,state.day,state.dayResult,state.ended,modal,dawn,rescuing,lootOffer,battle,hasVisitors,visitors.length,state.pendingOffers?.length,w64.choice,w64.nightDay,w64.nightArrivals,w64.nightClosed]);
  useEffect(()=>{if(!story64||screen!=='shop'||state.ended||modal||dawn||rescuing)return;if(proposal&&!w64.kingDeclined){setModal('royalOffer');return}
    if(bananaVisit){setRoom('shop');return}
    if(state.day===30&&!proposal){if(!w64.war)setData(prepareWar);setModal('world64');keys.current.clear();return}if(state.day>=8&&!w64.choice){setModal('customer64');keys.current.clear();return}if(w64.exploring&&(canExplore(state)||canPurchase(state))){setModal('world64');keys.current.clear();return}if(state.day>=20&&!has(state,'waterNotice')){setData(s=>flag(s,'waterNotice','연구원: 세계수를 유지하는 0.1급수가 부족합니다. 왕국 지하에는 아직 0.1급수가 흐릅니다.'));announce((w64.faction==='demon'?'바나나: 세계수가 위험해! 0.1급수를 구할 길을 찾아 줘. ':w64.faction==='kingdom'?'왕실 공고 · ':'호외 · ')+'왕국이 급수 공급을 거절하고 전쟁을 선포했습니다.')}} ,[story64,screen,state.day,state.ended,modal,dawn,rescuing,w64.choice,w64.war,w64.flags.waterNotice,w64.location,w64.home,w64.exploring,state.dayResult]);
  const weddingPending=!!state.wedding&&!state.wedding.attended
  const largeRoom=['bazaar','town','secret','official','crossroads','castle','bananaCastle','city','deliveryYard','weddingHall','facility','pigVillage'].includes(room)
  const mapW=room==='town'?TOWN_W:largeRoom?MARKET_W:room==='warehouse'?300:400
  const mapH=room==='town'?TOWN_H:largeRoom?MARKET_H:room==='warehouse'?210:280
  const tomorrow=bossFor(endless?state.day+1:Math.min(30,state.day+1),state.patternSeed,endless,state.region)
  useEffect(()=>{const prev=unlockPrev.current;unlockPrev.current={day:state.day,region:productRegion,mode,screen,tutorial};if(screen!=='shop'||tutorial||state.ended||!prev||prev.screen!=='shop'||prev.mode!==mode||prev.tutorial||state.day!==prev.day+1)return;const newItems=officialGoods(state.day,productRegion,false).filter(x=>!unlocked(x,prev.day,prev.region));if(newItems.length)setUnlockNotice(newItems)},[state.day,state.region,mode,screen,tutorial,state.ended])
  useEffect(()=>{if(!unlockNotice||dawn||rescuing)return;const t=setTimeout(()=>setUnlockNotice(null),4400);return()=>clearTimeout(t)},[unlockNotice,dawn,rescuing])
  const forgeSlots=forgeInventory(state.items,state.day,productRegion,state.secretRoute==='hungry')
  const designable=forgeSlots.filter(x=>x.stock>0&&!x.locked)
  const designItem=designable.find(x=>x.id===designId)||designable[0]
  useEffect(()=>{if(tutorial||endless||room!=='town'||!night||!state.wedding?.attended||townRegion!==weddingRegion)return;const seed=Math.random();setData(s=>visitCouple(s,()=>seed))},[room,night,player.x,player.y,state.wedding,townRegion,weddingRegion])


  useEffect(()=>{if(room!=='castle'||modal||castleRear)return;if(caughtByMagic(player.x,player.y,guardPhase)){keys.current.clear();setPlayer({x:240,y:300,dir:'back',frame:0});announce('감시 마법에 닿았다. 입구로 돌아갑니다.')}},[room,modal,player.x,player.y,guardPhase,castleRear]);
  useEffect(()=>{if(!guestHours&&!bananaVisit){setGuestArrival(0);return}setGuestArrival(0);const started=Date.now();const t=setInterval(()=>{const n=Math.min(1,(Date.now()-started)/1700);setGuestArrival(n);if(n===1)clearInterval(t)},50);return()=>clearInterval(t)},[guestHours,bananaVisit,state.day]);
  const movementContext={townRegion,large:largeRoom,night,oldTown,atHome,endless,rearPath:oldTown&&!endless&&rearPathOpen(state),fridge:state.fridge,phone:state.phone,oldWoman:oldWomanAvailable,secretOpen:false,wedding:weddingPending&&townRegion===weddingRegion,tunnel:tunnelReady,couple:!!viewedWedding?.attended,dealers};
  const wanderingRoom=['town','city','pigVillage'].includes(room);
  useEffect(()=>{if(screen!=='shop'||!wanderingRoom||modal)return;const t=setInterval(()=>setResidentTick(v=>v+1),110);return()=>clearInterval(t)},[screen,room,wanderingRoom,modal]);
  const wandering=wanderingRoom?residentPositions(room,townRegion,residentTick,movementContext):[];
  const talkingResident=residentSpeaker(wandering,player);
  const fixedSpeaker=(room==='town'||room==='city')?cityLife(room,townRegion).people.filter(n=>!isMobile(room,townRegion,n.name)).filter(n=>Math.hypot(n.x-player.x,n.y-player.y)<=32).sort((a,b)=>Math.hypot(a.x-player.x,a.y-player.y)-Math.hypot(b.x-player.x,b.y-player.y))[0]:null;
  const portal=portalAt(room,player,movementContext)
  const nearby = useMemo(() => {
    if(portal)return portal[0]
    if(room==='crossroads'){if(player.y>=155&&player.y<=244){if(Math.abs(player.x-174)<23)return 'signLeft';if(Math.abs(player.x-240)<22)return 'signBroken';if(Math.abs(player.x-306)<23)return 'signRight'}return ''}
    if(room==='weddingHall'){return player.y>=95&&player.y<=145&&Math.abs(player.x-240)<65&&!state.wedding?.attended?'ceremony':''}
    if(room==='deliveryYard'){if(player.y>=135&&player.y<=205&&Math.abs(player.x-240)<65)return 'delivery';return ''}
    if(room==='facility')return player.y<155&&Math.abs(player.x-240)<90?'facilityService':'';
    if(room==='pigVillage')return player.y<160&&Math.abs(player.x-240)<70?'pigAudience':talkingResident?'cityTalk':'';
    if(room==='city'){if(serviceAt(room,townRegion,player))return 'facilityEntry';return (talkingResident||fixedSpeaker)?'cityTalk':''}
    if(room==='bananaCastle'){if(player.y<156&&Math.abs(player.x-240)<65)return 'bananaAudience';return ''}
    if(room==='castle'){if(castleRear&&player.y<151&&Math.abs(player.x-240)<50)return 'rearAudience';return ''}
    if(room==='town'){
      if(!tutorial&&!endless&&night&&atHome&&Math.abs(player.x-230)<42&&Math.abs(player.y-330)<42&&(partnerAvailable(state)||partnerActive(state)||state.partner?.status==='rivalWon'))return 'partner';
      if(player.x>=610&&player.y>=190&&player.y<=285)return 'taxi';
      if(player.y>=147&&player.y<=165){if(weddingPending&&townRegion===weddingRegion&&Math.abs(player.x-595)<70)return 'wedding'}
      return serviceAt(room,townRegion,player)?'facilityEntry':(talkingResident||fixedSpeaker)?'cityTalk':''
    }
    if(room==='official')return officialTarget(player.x,player.y)?.action||''
    if(room==='secret'){if(!oldWomanAvailable)return '';if(player.x<165&&player.y<170)return 'secretPath';if(player.x>300&&player.y>=164&&player.y<195)return 'altar';return ''}
    if(room==='bazaar'){
      if(player.x>=415&&player.y>=115&&player.y<=190)return 'elements'
      if(player.x>=380&&player.y>=268)return 'tunnelBuilder'
      if(dealers.some(d=>Math.abs(player.x-d.x)<50&&player.y>=d.y+55&&player.y<=d.y+84))return 'dealer'
      return ''
    }
    if (room === 'warehouse') {
      if(state.computer&&player.x>94&&player.x<140&&player.y<100)return 'computer'
      if(state.phone&&player.x>160&&player.x<205&&player.y>120&&player.y<170)return 'phone'
      if (player.x < 75 && player.y > 120 && player.y < 180) return 'forge'
      if (player.x < 85 && player.y < 95) return 'stock'
      if (state.fridge&&player.x > 115 && player.x < 185 && player.y < 95) return 'fridge'
      if (player.x > 215 && player.y < 95) return 'codex'
      return ''
    }
    if(bananaVisit&&guestArrival>=1&&Math.hypot(player.x-240,player.y-180)<56)return 'bananaOffer'
    if(guestHours&&guestArrival>=1&&player.y>=170&&player.y<=230){if(guestVisit(state)&&state.mysteryOrder?.day!==state.day&&Math.abs(player.x-240)<32)return 'bossClient';if(stats(state).dryDays+(stats(state).dailySales===0?1:0)>=5&&Math.abs(player.x-100)<32)return 'emptyShop'}
    if (player.x >= furniture.board && player.x <= furniture.board+52 && player.y <= 92) return 'board'
    if (player.y >= 103 && player.y<=192 && waitingVisitors.some(v=>Math.abs(player.x-v.x)<75)) return 'trade'
    return ''
  }, [portal?.[0],endless,castleRear,room, player, visitors, dealerCount,state.region,state.secretRoute,oldWomanAvailable,night,weddingPending,state.fridge,tunnelReady,state.computer,state.phone,townRegion,atHome,oldTown,weddingRegion,state.partner,state.wedding,tutorial,endless,bananaVisit,guestArrival,residentTick,tradingNight64,guestHours,furniture.board])

  useEffect(()=>{const gate=portalGate.current;if(gate.room!==room){gate.room=room;gate.blocked=!!portal;return}if(!portal){gate.blocked=false;return}if(gate.blocked||screen!=='shop'||modal||rescuing||dawn||state.ended||!keys.current.size)return;gate.blocked=true;if(tutorial&&['crossroads','bazaar','bazaarTunnel','secretEntry'].includes(portal[0])){keys.current.clear();announce('튜토리얼에서는 기본 상점 운영을 연습합니다.');return}open(portal[0])},[screen,modal,rescuing,dawn,state.ended,room,player.x,player.y,portal?.[0],townRegion]);

  useEffect(() => {
    if (storyData) setSaveError(!store(storyData))
  }, [storyData])
  useEffect(()=>{if(!endlessData)return;setSaveError(!store(endlessData,true));setRecords(old=>{const next=recordRun(old,endlessData);try{localStorage.setItem(RECORD_KEY,JSON.stringify(next))}catch{}return next})},[endlessData])

  useEffect(() => {
    if (screen !== 'shop' || !view.current) return
    const el = view.current
    const resize = () => {
      const top=el.getBoundingClientRect().top,foot=el.parentElement.querySelector('footer');
      const height=Math.min(window.innerHeight,document.documentElement.clientHeight||window.innerHeight,window.visualViewport?.height||window.innerHeight);
      const h=Math.max(100,height-top-(foot?.getBoundingClientRect().height||0)-16);
      const w=Math.max(80,Math.min(el.clientWidth,document.documentElement.clientWidth,window.visualViewport?.width||window.innerWidth)-8);const fit=zoom==='auto'?Math.min(w/mapW,h/mapH):w/mapW;
      const next=Math.max(.1,Math.floor(fit*1000)/1000);setScale(old=>Math.abs(old-next)<.001?old:next);
    }
    const ro=typeof ResizeObserver==='function'?new ResizeObserver(resize):null;
    const hud=el.parentElement.querySelector('.hud'),foot=el.parentElement.querySelector('footer'),guide=el.parentElement.querySelector('.tutorial-guide');
    [el,hud,foot,guide].filter(Boolean).forEach(node=>ro?.observe(node));
    window.addEventListener('resize',resize);window.visualViewport?.addEventListener('resize',resize);resize();
    return()=>{ro?.disconnect();window.removeEventListener('resize',resize);window.visualViewport?.removeEventListener('resize',resize)};
  }, [screen,room,tutorial,zoom,mapW,mapH])

  function leaveGame(){setModal('');setScreen('menu');setPractice(null);setMode('story');setBattle(null);setLootOffer(null);setLootQueue([]);setDawn(null);setToast(null);setUnlockNotice(null);updateVisitors([]);setActiveId(null);keys.current.clear()}
  function start(reset,training=false,targetMode='story') {
    if(!training&&!unlockedModes)return;
    const selected=targetMode==='endless'?endlessData:storyData;
    if(!training&&!reset&&!selected)return;
    if(reset&&!training&&selected&&!selected.ended&&!window.confirm('기존 '+(targetMode==='endless'?'무한':'스토리')+' 모드 저장을 새 게임으로 덮어쓸까요?'))return;
    setMode(targetMode);setPractice(null);
    if(training){setPractice({...fresh(),gold:1000000000,playerName:'견습 상인',shopName:'연습 상점',patternSeed:0,eye:4,tutorial:true,items:catalog.map(x=>({...x,stock:x.id===3?5:x.stock}))});setNote('튜토리얼 · 자금 무한 · 본편 저장과 분리됩니다.');updateVisitors([]);setActiveId(null);setCool(1200)}
    if (!training && !reset && selected.ended && !selected.rescueEvent) { setScreen('shop'); setModal('ending'); return }
    if (reset&&!training) {
      (targetMode==='endless'?setEndlessData:setStoryData)({...fresh(),designs:{...designLibrary.designs},endless:targetMode==='endless',appearance:selectAppearance(custom,archive),playerName:cleanName(playerName,'상점주인'),shopName:cleanName(shopName,'LAST SHOP')})
      setNote('새로운 영업을 시작합니다.')
      updateVisitors([]);setActiveId(null)
      setCool(2500)
    }
    setUnlockNotice(null);setVisitRegion(null);setRoom('shop')
    setModal(reset&&!training&&targetMode==='story'?'intro64':'')
    setBattle(null)
    setLootOffer(null)
    setLootQueue([])
    setPendingTeam([])
    tradeLock.current=false; resultLock.current=false; dayLock.current=false; lootLock.current=false;
    if(!training&&!reset&&selected.pendingOffers?.length){const [first,...rest]=selected.pendingOffers;setLootOffer(first);setLootQueue(rest);setLootPrice(selected.lootDraft?.price??initialLoot(first));setLootPatience(selected.lootDraft?.patience??100);setLootQty(Math.min(first.quantity,Math.max(1,selected.lootDraft?.qty??purchaseQuantity(first,selected.gold))));setModal('loot')}
    setPlayer({ x: 200, y: 118, dir: 'front', flip: false, frame: 0 })
    setScreen('shop')
  }

  function open(which,visitorId=null) {
    if(rescuing||dawn)return
    if(story64&&['town','bazaar','official','bazaarTunnel','market','dealer','office'].includes(which)&&!rest64&&!late64&&!purchase64){announce('모든 판매가 끝난 뒤 마을과 시장을 이용하세요.');return}
    if(story64&&w64.home==='home'&&['castle','castleRear','bananaCastle','pigVillage','city','pigAudience','bananaAudience','rearAudience'].includes(which)){announce('명성이 부족합니다. 첫 이사를 완료한 뒤 입장할 수 있습니다.');return}
    if(story64&&['town','crossroads','bazaarExit','officialExit','weddingExit'].includes(which)){
      if(!canExplore(state)&&!canPurchase(state)){announce('모든 판매가 끝난 뒤 외출할 수 있습니다.');return}
      const returning=['bazaarExit','officialExit','weddingExit'].includes(which);
      setData(s=>{const w=world(s),next=changeWorld(s,{exploring:true,location:w.home});return changeWorld(next,{mapSchema:MAP_SCHEMA,mapPos:returning&&w.mapSchema===MAP_SCHEMA&&w.mapPos?w.mapPos:spawnAt(next,w.home)})});
      setRoom('shop');setModal(departureDue(state)?'taxiCinema':'world64');keys.current.clear();return
    }
    if(endless&&['castle','castleRear','bananaCastle','pigVillage','castleAudience','rearAudience','bananaAudience'].includes(which)){announce('무한 모드에서는 엔딩 루트를 이용할 수 없습니다.');return}
    if(tutorial){if(['crossroads','taxi','roadLocked','office','secretEntry','tunnelBuilder','bazaar','bazaarTunnel','castle','castleRear','bananaCastle','pigVillage','city'].includes(which)){announce('튜토리얼에서는 기본 상점 운영을 연습합니다.');return}if(['board','stock','town'].includes(which))setData(s=>({...s,...(which==='board'?{tutorialBoard:true}:which==='stock'?{tutorialStock:true}:night?{tutorialTown:true}:{})}))}
    if(which==='oldWoman'&&room!=='deliveryYard')return
    if(['oldWoman','secretPath'].includes(which)&&!canMeetOldWoman(state))return
    setTab('전체');
    const roads={crossroads:['crossroads',240,125],roadBack:['town',360,410],castle:['castle',240,300],castleRear:['castle',240,145],bananaCastle:['bananaCastle',240,300],pigVillage:['pigVillage',240,145],city:['city',240,300],cityBack:['crossroads',240,270],castleBack:['crossroads',['bananaCastle','pigVillage'].includes(room)?55:castleRear?390:425,castleRear?115:211]};
    if(roads[which]){if(!night||!canVisitRoad({townRegion})||which==='city'&&(!state.fridge||townRegion>1)||which==='castleRear'&&(!oldTown||!rearPathOpen(state))||which==='castle'&&townRegion>1||which==='bananaCastle'&&!oldTown||which==='pigVillage'&&townRegion!==1)return;const [r,x,y]=roads[which];if(which==='city')setData(s=>({...s,cityVisited:true}));setRoom(r);setPlayer({x,y,dir:'back',frame:0});keys.current.clear();if(which==='pigVillage'){setModal('pigAudience')}if(which==='bananaCastle'){setBananaStage(0);setModal('bananaAudience')}if(which==='castle'||which==='castleRear'){setCastleRear(which==='castleRear');if(which==='castle'&&townRegion===1&&!castleGearReady(state)){specialEnd('guarded')}else setModal(which==='castle'?'castleAudience':'rearAudience')}if(which==='castleBack')setCastleRear(false);return}
    if(['signLeft','signBroken','signRight','taxi'].includes(which)){if(which!=='taxi'&&!tutorial)setData(s=>sign(s,which));setModal(which);return}
    if(which==='roadLocked'){announce('이 길은 초보 시장의 갈림길과 이어져 있지 않다. 택시를 이용하자.');return}
    if(['rearAudience','bananaAudience'].includes(which)&&!oldTown)return;
    if(which==='facilityEntry'){const b=serviceAt(room,townRegion,player);if(!b)return;setFacility({...b,from:room});setRoom('facility');setPlayer({x:240,y:280,dir:'back',frame:0});keys.current.clear();return}
    if(which==='facilityBack'&&facility){setRoom(facility.from);setPlayer({x:facility.x,y:facility.y+facility.h+27,dir:'front',frame:0});keys.current.clear();return}
    if(which==='facilityService'){setModal('facilityService');return}
    if(which==='pigAudience'){setModal('pigAudience');return}
    if(which==='bananaAudience'){setBananaStage(0);setModal('bananaAudience');return}
    if(which==='weddingExit'){setRoom('town');setPlayer({x:595,y:171,dir:'front',frame:0});keys.current.clear();return}
    if(which==='ceremony'){if(weddingPending){keys.current.clear();setModal('wedding')}return}
    if(which==='deliveryEntry'||which==='deliveryBack'){if(state.ended)return;const enter=which==='deliveryEntry';setRoom(enter?'deliveryYard':'warehouse');setPlayer({x:enter?240:232,y:enter?280:150,dir:'back',flip:false,frame:0});keys.current.clear();return}
    if(which==='partner'){if(!tutorial&&!endless&&night&&atHome)setModal('partner');return}
    if(which==='cityTalk'){const n=talkingResident||fixedSpeaker;if(n){setTownSpeaker({...n,baseLine:n.line,line:residentLine(n,state.day)});setModal('cityTalk');keys.current.clear()}return}
    if(which==='bananaOffer'&&bananaVisit){setModal(which);return}
    if(which==='computer'){if(state.computerBroken){announce('컴퓨터 고장 · 도시 수리점으로 가세요.');return}const next=computerUse(state);if(next.computerBroken){setData(next);announce('컴퓨터가 고장났습니다. 수리점으로 가세요.');return}setCart({});setCoupon(false)}
    if(which==='fridge'&&!tutorial&&!endless&&night)setData(s=>({...s,progress:{...stats(s),fridgeVisits:stats(s).fridgeVisits+1}}));
    if(which==='phone'&&!night){announce('전화 주문은 밤에만 가능합니다.');return}
    if(which==='bazaarTunnel'&&fieldTrade){
      if(tunnelReady)setModal('tunnels67')
      return
    }
    if(which==='tunnelBuilder'){
      if(fieldTrade&&!tunnelReady){announce('휴식일에 밀매상을 직접 찾아가면 새 땅굴이 열립니다.');return}
      setModal('tunnel');return
    }
    if(['town','townExit','bazaar','bazaarExit','secretEntry','secretExit','official','officialExit','bazaarTunnel','tunnelReturn'].includes(which)){
      if(['town','bazaar','official','bazaarExit'].includes(which)&&!night){announce('마을은 밤에만 방문할 수 있습니다.');return}
      if(which==='secretEntry'&&(!oldWomanAvailable||state.secretRoute!=='open'))return
      if(which==='town'){setVisitRegion(null);if(!tutorial)setData(s=>visit(s,s.region))};if(which==='townExit'&&!atHome)return;if(which==='tunnelReturn'&&!atHome)return;if(which==='bazaarTunnel')setVisitRegion(null);
      if(['bazaarTunnel','tunnelReturn'].includes(which)&&!tunnelReady)return
      const dest={town:['town',92,413],townExit:['shop',200,246],bazaar:['bazaar',240,298],bazaarExit:['town',360,132],official:['official',240,298],officialExit:['town',125,170],secretEntry:['secret',240,280],secretExit:['deliveryYard',65,195],bazaarTunnel:['bazaar',64,264],tunnelReturn:['deliveryYard',421,270]}[which]
      setRoom(dest[0]);setPlayer({x:dest[1],y:dest[2],dir:'back',frame:0});keys.current.clear();if(which==='town'&&!tutorial&&!endless&&departureDue(state)){setModal('taxiCinema');return}if(which==='secretEntry')announce('음산한 기운이 느껴진다.');if(which==='bazaarTunnel')announce('창고 아래의 비밀 통로로 골목 시장에 도착했다.');return
    }
    if(which==='altar'&&!canUseAltar(state)){if(oldWomanAvailable&&state.secretRoute==='open'){setData(s=>({...s,demonRecipeKnown:true}));setModal('altar')}else announce('제단은 아직 반응하지 않는다.');return}
    if(which==='wedding'){if(!weddingPending||townRegion!==weddingRegion)return;setRoom('weddingHall');setPlayer({x:240,y:280,dir:'back',frame:0});keys.current.clear();return}
    if (which === 'warehouse') {
      setRoom('warehouse')
      setPlayer({ x: 150, y: 177, dir: 'back', flip: false, frame: 0 })
      keys.current.clear()
      return
    }
    if (which === 'exit') {
      setRoom('shop')
      setPlayer({ x: 42, y: 118, dir: 'side', flip: false, frame: 0 })
      keys.current.clear()
      return
    }
    if (!which) return
    if(which==='dealer'){const target=dealers.find(d=>Math.abs(player.x-d.x)<50&&player.y>=d.y+55&&player.y<=d.y+84);if(!target)return;setDealerIndex(target.i)}
    if(which==='market'){const target=officialTarget(player.x,player.y);if(target?.action!=='market')return;setOfficialIndex(target.index)}
    if(which==='forge'){setDesignOpen(false);const weapon=designable[0];if(weapon)setDesignId(weapon.id)}
    if (which === 'trade') {
      const target=visitorsRef.current.filter(v=>v.phase==='wait').sort((a,b)=>Math.abs(a.x-player.x)-Math.abs(b.x-player.x)).find(v=>!visitorId||v.uid===visitorId)
      if(!target)return
      setActiveId(target.uid);setBuyOld(false);tradeLock.current=false;
      const first = available.find(x=>likes(target,x)&&target.preference===x.icon) || available.find(x=>likes(target,x)) || available[0]
      if (first) {
        setItemId(first.id)
        setPrice(initialSale(first,productRegion))
      }else{setItemId(null);setPrice(0)}
    }
    if(which==='oldWoman')setData(s=>canMeetOldWoman(s)?({...s,oldTalkDay:s.oldTalkDay??s.day}):s);
    setModal(which)
  }

  useEffect(() => {
    function down(e) {
      if (screen !== 'shop'||rescuing||dawn) return
      const k = e.key.toLowerCase()
      if (k === 'escape') {
        if(['royalOffer','bananaOffer','world64','customer64','intro64'].includes(modal))return
        if(story64&&['forge','altar','oldWoman','secretPath','inventory','taxi','dealer'].includes(modal)&&w64.exploring){setModal('world64');return}
        if(modal==='endingReplay'){setModal('archive');return}
        if (modal && !['moving','battle','ending','loot','bananaAudience','castleAudience','castleChoice','bossReveal','taxiCinema','partnerResult','partnerRival','revengeStory'].includes(modal)) setModal(['archive','records','achievements','endingReplay'].includes(modal)&&screen==='shop'&&state.ended?'ending':'')
        return
      }
      if (modal || (e.repeat&&!keys.current.has(k))) return
      if (Object.values(keybind).includes(k)||['arrowup','arrowdown','arrowleft','arrowright'].includes(k)) e.preventDefault()
      keys.current.add(k)
      if(k===keybind.interact&&!e.repeat){if(debugAvailable(state,keybind)&&!tutorial&&!endless&&(!nearby||nearby==='computer')){keys.current.clear();setDebugCode('');setDebugMessage('');debugLock.current=false;setModal('debug62');return}if(nearby)open(nearby)}
    }
    function up(e) {
      keys.current.delete(e.key.toLowerCase())
    }
    function clear() {
      keys.current.clear()
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', clear)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', clear)
    }
  }, [screen, modal, nearby, available,rescuing,dawn,state,townRegion,room,castleRear,keybind])

  useEffect(() => {
    if (screen !== 'shop' || modal || rescuing || dawn) {
      keys.current.clear()
      return
    }
    const id = setInterval(() => {
      const k = keys.current
      let dx = +keyHeld(k,keybind,'right') - +keyHeld(k,keybind,'left')
      let dy = +keyHeld(k,keybind,'down') - +keyHeld(k,keybind,'up')
      if (!dx && !dy) {
        setPlayer((p) => (p.stride||p.frame ? { ...p, stride:0, frame: 0 } : p))
        return
      }
      setPlayer((p) => {const pace=(room==='crossroads'?2.4:2.4*(1+state.speed*.2))*speedBoost(state);const next=walk(room,p,dx,dy,pace,mapW,mapH,movementContext);const moved=Math.hypot(next.x-p.x,next.y-p.y);const stride=moved?((p.stride||0)+moved)%40:0;return ({
        ...next,
        dir: dy < 0 ? 'back' : dy > 0 ? 'front' : 'side',
        flip: !dy && dx < 0,
        stride,frame:stepPhase(stride),
      })})
    }, 32)
    return () => clearInterval(id)
  }, [screen, modal, room, state.speed,state.coffeeUntil,rescuing,night,dawn,state.fridge,oldTown,atHome,state.phone,oldWomanAvailable,tunnelReady,dealerCount,state.wedding?.attended,state.wedding?.argumentDay,viewedWedding?.attended,townRegion,weddingRegion,weddingPending,state.secretRoute,keybind])

  useEffect(() => {
    // Shop time continues during negotiations, including other customers' timers.
    if(screen!=='shop'||late64||rescuing||dawn||(modal&&modal!=='trade')||lootOffer||battle||state.ended||rest64||story64&&state.day>=30||state.dayResult&&!tradingNight64)return
    let last=Date.now()
    const timer=setInterval(()=>{
      const now=Date.now(),dt=Math.min(1000,Math.max(0,now-last));last=now
      const {next,expired}=stepVisitors(visitorsRef.current,dt,tutorial)
      let list=next
      if(expired.length){
        setData(s=>({...s,progress:expired.reduce((p,h)=>tradeProgress({...s,progress:p},null,false,h.poor,false,true),stats(s)),rating:clamp(s.rating-.3*expired.length,0,5),party:expired.reduce((p,h)=>h.monster&&world(s).choice!=='monster'?p:addParty(p,h,(!h.monster&&s.retained?.[h.i])||memberFor(h),boss.party),s.party)}))
        const selected=expired.find(h=>h.uid===activeId)
        if(selected){tradeLock.current=true;setModal('');setActiveId(null);setBuyOld(false);announce(selected.name+' · '+timeoutLine(selected))}
        setNote((selected||expired[0]).name+' · '+timeoutLine(selected||expired[0]))
      }
      coolRef.current-=dt
      if(coolRef.current<=0&&(tradingNight64?w64.nightArrivals<3:state.party.length<boss.party)&&!expired.length){
        const free=VISITOR_SLOTS.filter(x=>!list.some(v=>v.x===x))
        if(free.length){
          const count=tutorial?(list.length?0:1):Math.min(free.length, tradingNight64?3-w64.nightArrivals:3,list.length===0&&Math.random()<.55?2:1)
          const preferred=[...free].sort((a,b)=>Math.abs(a-200)-Math.abs(b-200))
          const arrivals=preferred.slice(0,count).map(x=>{const h=makeVisitor(state.rating,boss.g+productRegion,productRegion,state.day,x,boss.element,marketSince(state));return tutorial?{...h,i:0,name:'레온',job:'기사',personality:'일반적',poor:false,banana:false,oldItem:null,preference:'icon-sword',preferenceElement:'',gold:600,max:90000,left:90000}:tradingNight64||w64.choice==='monster'?monsterVisitor(state,h):visitorDemand(state,h,story64)})
          list=[...list,...arrivals]
          setData(s=>{const counted=countArrivals(s,arrivals);return tradingNight64?changeWorld(counted,{nightArrivals:world(s).nightArrivals+arrivals.length}):counted})
        }
        coolRef.current=2500+Math.random()*5000
      }
      if(list.length||visitorsRef.current.length)updateVisitors(list)
    },100)
    return ()=>clearInterval(timer)
  },[screen,modal,activeId,state.rating,state.party.length,productRegion,w64.moveDay,state.regionSince,state.day,boss.party,boss.g,boss.element,lootOffer,battle,state.ended,state.dayResult,rescuing,dawn,rest64,late64,tradingNight64,w64.nightArrivals,w64.forge,w64.choice,story64])

  function finishTrade(buy, forcedFailure = false, freePig=false, bundle=false) {
    const hero=visitorsRef.current.find(v=>v.uid===activeId)
    if (!hero || hero.phase!=='wait' || hero.left<=0 || tradeLock.current) return
    if (buy && (!chosen || !Number.isSafeInteger(price) || price <= 0)) return

    const addon=bundle&&buy?extraOffer(state,hero,chosen,price):null
    if(bundle&&!addon)return
    const old=buyOld&&!hero.poor?hero.oldItem:null
    const oldCost=old?usedBuyPrice(old):0
    if(buy&&old&&state.gold+price<oldCost){setNote('중고품 매입 비용이 부족합니다.');return}
    tradeLock.current=true
    let message = forcedFailure ? '흥정 실패! 용사가 다른 상점으로 떠났습니다. 평판 -2%p' : '용사가 상점을 떠났습니다.'
    let leaveLine = forcedFailure&&hero.left<=hero.max*.04?timeoutLine(hero):lineFor(hero, chosen, false)
    let equipped = false
    let atk = 27
    let def = 3
    let potion = false
    let ratingDelta = forcedFailure ? -.1 : 0

    if (buy && chosen) {
      if (!likes(hero,chosen)) {
        leaveLine = '이건 내가 찾던 물건이 아니야.'
        message='선호하는 물건이 아니어서 구매하지 않았습니다.'
      } else if (!hero.poor && !freePig && price > saleLimit(hero, chosen, state.rating, state.haggle)) {
        tradeLock.current=false
        announce("현재 지불 한도를 초과했습니다. 가격을 낮춰 주세요.")
        return
      } else {
        equipped = true
        if (isBanana(hero)) ratingDelta = bananaRatingBonus(chosen)
        else if (price <= chosen.price) ratingDelta = 0.15
        else ratingDelta = 0.1
        atk = chosen.atk ?? (chosen.id === 1 ? 42 : chosen.id === 3 ? 34 : 27)
        def = chosen.def ?? ([2, 4].includes(chosen.id) ? 9 : 3)
        potion = chosen.id === 5 || chosen.icon === "icon-potion-red"
        leaveLine = lineFor(hero, chosen, true)
        message = hero.poor||freePig?`${chosen.name} 무료 증정 완료 · "${leaveLine}"`: `${chosen.name} 판매 성공! +${price} G · "${leaveLine}"${isBanana(hero)?' · 평판 +'+Math.round(bananaRatingBonus(chosen)*20)+'%p':''}`
      }
    }

    if(equipped&&addon)message+=' · '+addon.name+' 추가 판매 +'+addon.amount+' G'
    if(equipped&&battleSound)playSceneSound('paper');
    if(equipped&&old)message+=` · ${old.name} 매입 -${oldCost} G`
    setData((s) => s.ended||(equipped&&addon&&extraOffer(s,hero,chosen,price)?.id!==addon.id)||(equipped&&(!s.items.some(x=>x.id===chosen.id&&x.stock>0)||s.gold+(hero.poor||freePig?0:price)<oldCost||old&&s.usedItems?.some(x=>x.uid===old.uid)))?s:({
      ...(story64&&equipped&&!hero.poor&&!freePig?saleWorld(hero.monster?learnRecipe(s):s,!!hero.monster,chosen,boss.element):s),
      progress:tradeProgress(s,chosen,equipped,hero.poor||freePig,equipped&&!freePig&&price>=saleLimit(hero,chosen,s.rating,s.haggle)-stepFor(chosen.price,s.haggle),forcedFailure&&hero.left<=hero.max*.06),
      rating: clamp(s.rating + ratingDelta, 0, 5),
      bananaSold:!!s.bananaSold||!!(equipped&&isBanana(hero)&&chosen?.icon==='icon-banana'),
      ...(equipped?{gold:s.gold+(hero.poor||freePig?0:price)+(addon?.amount||0)-oldCost,usedItems:old?[...(s.usedItems||[]),old]:s.usedItems,...giftProtection(s,hero,chosen),soldCount:s.soldCount+Number(!hero.poor&&!freePig)+Number(!!addon),pigPizza:s.pigPizza||!!(hero.pig&&equipped&&chosen?.icon==='icon-pizza'),items:s.items.map(x=>x.id===chosen.id||x.id===addon?.id?{...x,stock:Math.max(0,x.stock-1)}:x)}:{}),
      party: hero.monster&&world(s).choice!=='monster'||tutorial&&!equipped?s.party:addParty(s.party,hero,!equipped&&s.retained?.[hero.i]&&!hero.monster?s.retained[hero.i]:memberFor(hero,{atk,def,potion,equipped,utility:equipped&&chosen?.icon==='icon-ticket',element:equipped?chosen.element||(chosen.id===1?"ice":""):"",gear:equipped?chosen.icon:"",gearId:equipped?chosen.id:null}),boss.party),
    }))
    setNote(message)
    updateVisitors(visitorsRef.current.map(h=>h.uid===hero.uid?{...h,phase:'leave',carried:equipped?chosen:null,line:leaveLine}:h));setActiveId(null);setBuyOld(false)
    setModal('')
  }

  function raisePrice() {
    const hero=visitorsRef.current.find(v=>v.uid===activeId)
    if (!hero || hero.phase!=='wait' || !chosen || !likes(hero,chosen) || hero.poor) return
    const quote=quoteRaise(hero,chosen,price,state.rating,state.haggle)
    if(!quote.left){finishTrade(false,true);return}
    updateVisitors(visitorsRef.current.map(h=>h.uid===hero.uid?{...h,left:quote.left}:h))
    if(!quote.accepted){announce(hero.personality==='성급함'?'너무 비싸! 빨리 정해 줘.':hero.personality==='느긋함'?'천천히 생각해 보니 이전 가격이 좋겠어.':'그 가격은 거절했습니다. 이전 제안가를 유지합니다.');return}
    setPrice(quote.price); setData(s=>learned(s,'haggle'))
  }
  function lowerLoot() {
    if (!lootOffer||lootLock.current) return
    const next = Math.max(1,lootPrice-stepFor(lootOffer.market,state.haggle))
    const patience = Math.max(0,lootPatience-8)
    if (!patience || next < lootLimit(lootOffer,patience,state.haggle)) {
      lootLock.current=true; setData(s=>resolveOffer(s,lootOffer,0,0,-.1))
      setNote('전리품 흥정 실패! 용사가 떠났습니다.'); advanceLootFlow(); return
    }
    setLootPatience(patience); setLootPrice(next)
  }
  function orderItem(x) {
    const price=deliveryPrice(x);if (state.gold < price) return
    setData((s) => s.ended||s.gold<price||(!s.endless&&s.day>=30)||!officialGoods(s.day,marketRegion).some(v=>v.id===x.id)?s:({ ...s, gold: s.gold - price, tutorialBought:tutorial||s.tutorialBought, parcelOrders: [...(s.parcelOrders||[]), { id: x.id, qty:1, day: s.day + 1 }] }))
    setNote(`${x.name} 주문 완료 · 다음 날 도착`)
  }

  function beginBattle() {
    if (story64&&(rest64||tradingNight64||state.day>=30))return
    if (tutorial&&!trainingReady)return
    if (visitorsRef.current.length || state.party.length<boss.party || battle || lootOffer || state.dayResult || state.ended) return
    resultLock.current=false
    setRoom('shop')
    setPlayer({ x: 200, y: 118, dir: 'front', flip: false, frame: 0 })
    if(story64)setData(s=>learned(s,'close'))
    setBattle({ boss, enemies: enemiesFor(boss), events: [], hp: boss.hp, team: state.party.map(x=>{const h=endless?endlessMember(x,state.day):{...x};return state.spouse?{...h,def:h.def+1}:h}), turn: 0, log: [boss.name+' 공략 시작 · '+boss.elementLabel], done: '' })
    setModal('battle')
  }



  useEffect(()=>{if(!battle||!battle.step)setSkipBattle(false)},[battle]);
  function skipCurrentBattle(){if(!battle||battle.done)return;let next=battle;const rng=tutorial||battle.succession?()=>.1:Math.random;for(let i=0;i<400&&!next.done;i++)next=action(next,rng);setSkipBattle(true);setBattle(next)}
  useEffect(() => {
    if (modal !== 'battle' || !battle || battle.done) return
    const id = setTimeout(() => {const next=action(battle,tutorial||battle.succession?()=>.1:Math.random);setBattle(b=>b===battle?next:b)}, battle.boss.isBoss&&!battle.step?1700:1200)
    return () => clearTimeout(id)
  }, [modal, battle])

  useEffect(()=>{if(skipBattle||!battleSound||modal!=='battle'||!battle)return;if(!battle.step&&battle.boss.isBoss)playBossIntro();else if(battle.events?.length){const e=battle.events[0],attacker=e.side==='hero'?battle.team[e.from]:null;const t=setTimeout(()=>playHit(e.kind,attacker?.gear==='icon-mace'||e.damage>70),220);return()=>clearTimeout(t)}},[battle,modal,battleSound,skipBattle]);
  useLayoutEffect(()=>{const e=battle?.events?.[0];if(modal!=='battle'||!e||!battleEffects||skipBattle)return;const src=document.querySelector(`[data-fighter="${e.side}-${e.from}"] .combat-body`),dst=document.querySelector(`[data-fighter="${e.side==='hero'?'enemy':'hero'}-${e.to}"] .combat-body`);if(!src||!dst)return;const a=src.getBoundingClientRect(),d=dst.getBoundingClientRect();const dx=(d.left+d.width/2)-(a.left+a.width/2)+(e.side==='hero'?-32:32),dy=d.top-a.top;const ranged=['icon-staff','icon-book','icon-shuriken','icon-talisman'].includes(battle.team[e.from]?.gear)&&e.side==='hero';const x=ranged?dx*.13:dx,y=ranged?0:dy;src.style.setProperty('--travel-x',`${x}px`);src.style.setProperty('--travel-y',`${y}px`);const anims=[];if(src.animate){anims.push(src.animate([{transform:'translate(0,0)'},{transform:`translate(${-x*.07}px,0)`,offset:.15},{transform:`translate(${x}px,${y}px)`,offset:.37},{transform:`translate(${x}px,${y}px)`,offset:.5},{transform:'translate(0,0)'}],{duration:900,easing:'ease-in-out'}));if(e.damage>0)anims.push(dst.animate([{filter:'none',transform:'none'},{filter:'brightness(2.8)',transform:`translateX(${e.side==='hero'?11:-11}px)`,offset:.38},{filter:'none',transform:'none'}],{duration:650,delay:180}));}return()=>anims.forEach(a=>a.cancel())},[modal,battle,battleEffects,skipBattle]);
  function recordResult(won){const roll=Math.random();setData(s=>recordRaid(s,boss,won,[],()=>roll));setBattle(null);setModal('');setNote(story64&&nightDue(state)?"공략 정산 중 · 곧 몬스터 영업 시작":"공략 종료 · 마을과 시장에서 구매할 수 있습니다.")}
  function storyDayAction(){
    if(bananaVisit){announce('상점 안 바나나에게 다가가 대화하세요.');return}
    if(!story64||state.ended||modal||rescuing||dawn||hasVisitors||state.pendingOffers?.length)return;
    if(state.day===30){setData(prepareWar);setModal('world64');return}
    if(rest64){setData(s=>s.day!==state.day?s:skipRest(s,restContext.current.away,x=>restAdvance(x,ageLoot)));return}
    if(late64){if(w64.location!==w64.home||room!=='shop'){announce('먼저 상점으로 복귀하세요.');return}if(dayLock.current)return;dayLock.current=true;setData(s=>{const next=restAdvance({...s,dayResult:'late'},ageLoot);return next.day===s.day?s:changeWorld({...next,rating:s.rating},{lateDay:null,restElapsed:0})});return}
    if(tradingNight64){
      if(dayLock.current||departureDue(state))return
      updateVisitors([]);setActiveId(null)
      setData(s=>changeWorld(s,{nightClosed:s.day}))
      finalizeDay(state.dayResult==='win');return
    }
    if(state.dayResult&&nightDue(state)){setRoom('shop');setPlayer({x:200,y:118,dir:'front',frame:0});setCool(500);setData(s=>changeWorld(s,{nightDay:s.day,nightArrivals:0}));setNote('야간 영업 시작 · 몬스터 손님');return}
    if(state.dayResult){if(w64.location!==w64.home||room!=='shop'){announce('상점으로 돌아온 뒤 다음 날로 넘어가세요.');return}finalizeDay(state.dayResult==='win')}else beginBattle()
  }
  function finalizeDay(won) {
    if(tutorial){if(!trainingFinish||state.pendingOffers?.length)return;setData(s=>finishEnding(nextDayState(s,ageLoot,()=>.99),'tutorial'));setRoom('shop');setModal('ending');setBattle(null);return}
    if(departureDue(state)&&!tutorial&&!endless){announce('오늘 밤 마을에 나가 보자.');return}if(rescuing||dawn||weddingPending||dayLock.current||!state.dayResult||state.pendingOffers?.length||state.ended)return; dayLock.current=true;
    if(endless||state.day<30)setDawn(state.day+1);setVisitRegion(null);setRoom('shop');setPlayer({x:200,y:118,dir:'front',frame:0});keys.current.clear();
    const seed=Math.floor(Math.random()*4294967296)
    setData(s=>{let n=seed;const rng=()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296};if(s.day!==state.day)return s
      const next=nextDayState(s,ageLoot,rng)
      return story64&&next.day!==s.day?changeWorld(next,{exploring:false,location:world(s).home,mapPos:null}):next})
    if(canMeetOldWoman(state)&&['new','hungry'].includes(state.secretRoute)&&state.oldTalkDay!=null&&state.day+1-state.oldTalkDay>=3&&!(state.pizzaGiven>0))announce('노파가 시장을 떠났습니다. 관리 위반 벌금 -200 G');
    setPendingTeam([])
    setLastBattleWon(won)
    setBattle(null)
    setModal('')
    setCool(4500 + Math.random() * 10500)
    setNote(won ? '자리세 납부 · 다음 날 영업 시작' : '공략 실패... 자리세 정산 후 다음 날로 넘어갔어.')
  }

  useEffect(()=>{dayLock.current=false},[state.day])
  useEffect(()=>{if(screen==='shop' && data?.ended&&!rescuing){setModal('ending');updateVisitors([]);setActiveId(null);keys.current.clear()}},[screen,data?.ended,rescuing])

  function beginSuccession(){
    if(!canUseAltar(state)||!state.demonEquipped||(state.altarSlots||[]).length!==ALTAR_SLOTS||state.ended)return;
    if(visitorsRef.current.length||state.pendingOffers?.length||battle)return; resultLock.current=false;
    const generation=state.challengeGeneration||boss.g; const target=bossFor(bossDate(generation),state.patternSeed,false,state.region);
    setBattle({boss:target,enemies:enemiesFor(target),events:[],hp:target.hp,team:[{name:'상점주인 · 마왕의 힘',i:0,merchant:true,hp:120,max:120,atk:target.hp+target.def+20,def:target.atk*3,equipped:true,element:'fire',gear:'icon-sword'}],turn:0,log:['마왕의 힘을 얻었다. 왕좌 계승전 시작!'],done:'',succession:true});setModal('battle');
  }
  function castleReturn(message){setBattle(null);setModal(story64?'world64':'');setRoom(story64?'shop':'crossroads');setCastleRear(false);setPlayer({x:425,y:211,dir:'front',frame:0});keys.current.clear();announce(message)}
  function challengeCastle(stage=1){if(endless||state.ended||!night||(!story64&&!oldTown&&townRegion!==1)||castleRear||!castleGearReady(state))return;const next=castleBattle(state,stage);if(!next)return;resultLock.current=false;setBattle(next);setModal('battle')}
  function startPartner(stage=1){const b=partnerBattle(state,stage);if(!b)return;resultLock.current=false;setRoom('castle');setCastleRear(false);setBattle(b);setModal('battle');keys.current.clear()}
  function startRival(){resultLock.current=false;setBattle(rivalBattle(state));setModal('battle')}
  function settleBattle() {
    setSkipBattle(false);
    if (!battle?.done||resultLock.current) return
    resultLock.current=true
    if(battle.rival){setBattle(null);if(battle.done==='win'){specialEnd('happyFamily')}else{setData(s=>({...s,partner:{...s.partner,status:'rivalWon'}}));recordStory('unrequited');setReplayId('unrequited');setModal(archive.unrequited?'partner':'partnerResult');setRoom('town');setPlayer({x:230,y:330,dir:'front',frame:0})}return}
    if(battle.partnerBattle){if(battle.done==='win'&&battle.castleStage<4){startPartner(battle.castleStage+1);return}setBattle(null);if(battle.done==='win'){setModal('partnerRival')}else{setData(s=>({...s,partner:{...s.partner,status:'failed'}}));castleReturn('공동 공략 실패. 동업 이벤트 종료.')}return}
    if(battle.castleChallenge){if(battle.done==='win'&&battle.castleStage<4){challengeCastle(battle.castleStage+1);return}if(battle.done==='win'){setModal('castleChoice');setBattle(null)}else castleReturn('도전 실패! 갈림길에서 다시 시작합니다.');return}
    if(battle.succession){if(battle.done==='win'){const generation=battle.boss.g+1;setData(s=>({...s,demonGeneration:generation,demonEnding:true,ended:true,...(s.world64?.flags?.witchMethod?{endingId:'greatDemon'}:{})}));setBattle(null);setModal('ending');announce('제'+generation+'대 마왕 탄생');}else{setBattle(null);setModal('altar');}return;}
    if (battle.done === 'win') {
      lootLock.current=false
      const queue = makeLootOffers(battle.team.filter((x) => x.hp > 0), state.day, state.secretRoute==='open',productRegion)
      const roll=Math.random();setData(s=>recordRaid(s,boss,true,queue,()=>roll))
      setPendingTeam(battle.team)
      if(!queue.length){setBattle(null);setModal('');return}
      setLootQueue(queue.slice(1))
      setLootOffer(queue[0])
      setLootPrice(initialLoot(queue[0])); setLootPatience(100); setLootQty(purchaseQuantity(queue[0],state.gold))
      setModal('loot')
      setBattle(null)
      return
    }
    if(tutorial){setData(s=>({...s,party:[],items:s.items.map(x=>x.id===3?{...x,stock:Math.max(1,x.stock)}:x)}));setBattle(null);setModal('');setCool(1000);announce('다시 손님에게 검을 판매해 공략을 연습하세요.');return}
    recordResult(false)
  }

  function confirmLootBuy() {
    if (!lootOffer || lootLock.current) return
    if (!Number.isSafeInteger(lootPrice) || lootPrice <= 0 || state.gold < lootPrice * lootQty || lootQty < 1 || lootQty > lootOffer.quantity || !Number.isSafeInteger(lootQty)) {
      setNote('골드가 부족해서 매입할 수 없어.')
      return
    }
    const unhappy = lootPrice < lootLimit(lootOffer,lootPatience,state.haggle)
    if (unhappy) { lootLock.current=true;setData(s=>resolveOffer(s,lootOffer));setNote("매입 가격이 너무 낮습니다. 용사가 다른 상점으로 떠났습니다."); advanceLootFlow(); return }
    lootLock.current=true
    setData(s=>resolveOffer(s,lootOffer,lootQty,lootPrice,.05))
    setNote(`${lootOffer.owner}에게서 ${lootOffer.name} ${lootQty}개 매입 완료 (${lootPrice * lootQty} G)`)
    advanceLootFlow(state.gold-lootPrice*lootQty)
  }

  function forge(x,y){if(!tutorial&&state.designs?.[x.id]&&state.gold>=forgeCost(x,y,state.smith)&&x.stock>0)commitDesign(y.id,state.designs[x.id]);setData(s=>afterSuccess(s,forgeItem(s,x.id,y.id),'forge'));setDesignId(y.id);setNote(y.name+' 제작 · 디자인 계승')}
  function sellLoot(index,quantity,official=false) {
    const batch=groupLoot(state.lootItems)[index];setData(s=>sellGroupedLoot(s,batch?.id,quantity,official,dealerIndex))
  }

  function declineLootBuy() {
    if(!lootOffer||lootLock.current)return;lootLock.current=true;
    setData(s=>resolveOffer(s,lootOffer));
    setNote(`${lootOffer.owner}의 전리품 매입을 거절했어.`)
    advanceLootFlow()
  }

  function advanceLootFlow(balance=state.gold) {
    if (lootQueue.length) {
      const next = lootQueue[0]
      setLootQueue((q) => q.slice(1))
      setLootOffer(next)
      setLootPrice(initialLoot(next)); setLootPatience(100); setLootQty(purchaseQuantity(next,balance))
    } else {
      setLootOffer(null)
      setModal('');setBattle(null);setNote(story64&&nightDue(state)?"공략 정산 중 · 곧 몬스터 영업 시작":"공략 종료 · 마을과 시장에서 구매할 수 있습니다.")
    }
  }

  useEffect(()=>{lootLock.current=false},[lootOffer])
  useEffect(()=>{if(modal==='loot'&&lootOffer)setData(s=>s.pendingOffers?.[0]===lootOffer?{...s,lootDraft:{price:lootPrice,patience:lootPatience,qty:lootQty}}:s)},[modal,lootOffer,lootPrice,lootPatience,lootQty])
  return (
    <main>
      {screen === 'menu' ? (
        <section className={"menu frame "+(badges.all&&decor.all?"complete-menu":"")}>
          <small>THE LAST MERCHANT</small>
          <h1>LAST SHOP</h1>
          <h2>마왕성 앞 마지막 상점</h2>
          <button onClick={()=>start(true,true)}>튜토리얼 모드{unlockedModes?' · 완료':''}</button>
          <button disabled={!unlockedModes} onClick={()=>{setNewMode('story');setModal('custom')}}>스토리 모드 시작{unlockedModes?'':' · 잠김'}</button>
          <button disabled={!unlockedModes} onClick={()=>{setNewMode('endless');setModal('custom')}}>무한 모드 시작{unlockedModes?'':' · 잠김'}</button>
          {!unlockedModes&&<small>튜토리얼 성공 후 두 모드가 해금됩니다.</small>}
          <button disabled={!canContinue} onClick={()=>start(false)}>스토리 이어하기</button>
          <button disabled={!unlockedModes||!endlessData||endlessData.ended} onClick={()=>start(false,false,'endless')}>무한 모드 이어하기</button>
          <button onClick={()=>setModal('records')}>무한 모드 최고 기록</button>
          <button onClick={()=>{setHint(null);setModal('archive')}}>엔딩 아카이브 · {ENDINGS.filter(e=>archive[e[0]]).length}/{ENDINGS.length}</button><button onClick={()=>setModal('achievements')}>도전과제 · {ACHIEVEMENTS.filter(a=>badges[a[0]]).length}/{ACHIEVEMENTS.length}</button>{trueReady&&!archive.trueShop&&<button onClick={()=>{setModal('trueShop')}}>마지막 장부</button>}<button onClick={()=>setModal('settings')}>설정</button><small title={packageInfo.version}>v0.67 개발판 07</small>
        </section>
      ) : (
        <>
          <header className="hud">{story64&&state.day>=20&&<b>전쟁 D-{30-state.day}</b>}{story64&&<button disabled={!!modal||rescuing} onClick={()=>setModal('guide67')}>목표</button>}{story64&&room==='shop'&&w64.home!=='home'&&<button disabled={rescuing||!!modal} onClick={()=>setModal('layout67')}>상점 배치</button>}<button onClick={()=>setModal('settings')}>설정</button>
            <b className="frame">{endless?"무한 모드 · ":""}DAY {state.day} · {story64?PLACES[w64.home].name:regions[state.region||0].name} · {state.shopName}</b>{story64?<><button disabled={rescuing||!!dawn||weddingPending||(!tradingNight64&&hasVisitors)||!!modal||state.ended||!!state.pendingOffers?.length||(!rest64&&!tradingNight64&&!state.dayResult&&state.day<30&&state.party.length<boss.party)} onClick={storyDayAction}>{state.day===30?'대전쟁':rest64?(daylight64?'휴식일 넘기기':'밤 스킵'):late64?'지각 · 다음 날로':tradingNight64?'밤 스킵 · 영업 종료':state.dayResult&&nightDue(state)?'야간 몬스터 영업 시작':state.dayResult?'밤 스킵':'영업 종료 · 공략 시작'}</button><button disabled={!!modal||!!dawn||rescuing||state.ended||hasVisitors} onClick={()=>{keys.current.clear();setModal('atlas653')}}>세계 지도</button><div className='frame'>{rest64?((restSeconds(state)<300?'낮':'밤')+' · '+Math.floor((restSeconds(state)<300?300-restSeconds(state):REST_END-restSeconds(state))/60)+':'+String((restSeconds(state)<300?300-restSeconds(state):REST_END-restSeconds(state))%60).padStart(2,'0')):late64?'오늘 영업 불가 · 명성 -15%p':night?'밤 '+(NIGHT_SECONDS-workSeconds(state))+'초'+(purchase64?' · 구매 가능':''):''}</div><div className="w64-week">{WEEK.map((d,i)=><span key={d} className={(i>=5?'rest ':'')+(i===weekIndex(state.day)?'today':'')}>{d} {i>=5?'휴':'근'}</span>)}</div></>:<button disabled={rescuing||!!dawn||weddingPending||hasVisitors||!!modal||state.ended||!!state.pendingOffers?.length||(!state.dayResult&&state.party.length<boss.party)||(tutorial&&(state.dayResult?!trainingFinish:!trainingReady))} onClick={()=>state.dayResult?finalizeDay(state.dayResult==='win'):beginBattle()}>{state.dayResult?("밤 스킵 · "+(NIGHT_SECONDS-workSeconds(state))+"초"):"영업 종료 · 공략 시작"}</button>}
            <b className="frame">{rest64?"휴식 · 자유 탐험":w64.choice==='monster'?'몬스터 전용':tradingNight64?"☾ 몬스터 영업":night?"☾ 야간":"☀ 영업 중"}</b>{weddingPending&&(story64&&w64.flags.weddingContact&&weddingRegion===0&&state.dayResult?<button disabled={!!modal||tradingNight64||!!state.pendingOffers?.length} onClick={()=>setModal('wedding')}>왕국 예식 담당자 · 청첩장</button>:<b className="frame">결혼식 초대 · 마을로 이동</b>)}<b className="frame gold" title={goldLabel+' G'} tabIndex={0} onClick={()=>announce(goldLabel+' G')}>{state.gold>=1e7&&!tutorial?state.gold.toExponential(2):goldLabel} G</b>
            <b className="frame">자리세 {state.rent} G</b>
            <div className="rating-ring" style={{ '--rating': `${ratingPercent}%` }}>
              <div>
                <strong>{ratingPercent}%</strong>
                <small>{rank}</small>
              </div>
            </div>
            <button disabled={rescuing} onClick={() => setModal('skill')}>스킬 · <span className='skill-count'>{skillPoints}P</span></button>
            <button disabled={rescuing||!!modal||tutorial||state.ended||hasVisitors||!!dawn||!!battle} onClick={()=>{setCustom(state.appearance);setModal('avatarEdit')}}>외형 편집</button><button disabled={rescuing||!!modal} onClick={()=>setModal('inventory')}>인벤토리</button><button disabled={rescuing} onClick={() => setModal('help')}>?</button><button onClick={()=>setZoom(z=>z==='auto'?'wide':'auto')}>{zoom==='auto'?'화면 확대':'전체 맞춤'}</button>
            <button disabled={rescuing||!!modal} onClick={()=>setModal('achievements')}>도전과제</button><button disabled={rescuing||(!tutorial&&hasVisitors)} onClick={leaveGame}>메뉴</button>
          </header>

          {story64&&goal&&!state.hideGuide67&&!state.ended&&<section className="tutorial-guide frame"><b>목표</b><span>{goal[1]}</span></section>}
          {tutorial&&!state.ended&&<section className="tutorial-guide frame" role="status"><b>튜토리얼 {trainingSteps.filter(x=>x[2]).length}/{trainingSteps.length} · 자금 ∞</b><span>{trainingCurrent>=0?trainingSteps[trainingCurrent][1]:'연습 완료!'}</span><small>{trainingSteps.map(([name,,done])=>(done?'✓ ':'○ ')+name).join('  ·  ')}</small></section>}
          <div ref={view} className="viewport" style={{ height: Math.ceil(mapH * scale)+2 }}>
            <div data-era={state.region} data-region={room==='shop'?productRegion:['town','official','bazaar','crossroads','castle','bananaCastle','city','pigVillage'].includes(room)?townRegion:state.region||0} data-night={night&&!daylight64?"yes":"no"} data-daylight={daylight64?"yes":"no"} data-counter={badges.gold100&&decor.gold100?'gold':''} data-platinum={badges.endless&&decor.endless?'yes':'no'} className={`world ${room === 'warehouse' ? 'warehouse-world' : room==='bazaar'?'bazaar-world':room==='town'?'town-world':room==='official'?'official-world':room==='secret'?'secret-world':room==='deliveryYard'?'delivery-yard-world':room==='weddingHall'?'wedding-hall-world':['crossroads','castle','bananaCastle','city','facility','pigVillage'].includes(room)?'adventure-world '+room+'-world':'shop-world'}`} style={{width:mapW,height:mapH,left:`calc(50% - ${mapW*scale/2}px)`,marginLeft:0,transformOrigin:"top left",transform: `scale(${scale})` }}>
              {room === 'shop' ? (
                <>
                  <Shelf designs={state.designs} items={state.items.filter(x=>regionAllows(x,productRegion)&&(unlockedItem(x,state.day,productRegion)))} left={furniture.equipment} type="equipment" title="장비" />
                  <Shelf designs={state.designs} items={state.items.filter(x=>regionAllows(x,productRegion)&&(unlockedItem(x,state.day,productRegion)))} left={furniture.potion} type="potion" title="물약" />
                  <div className="board frame" style={{left:furniture.board}}><img src={art(enemiesFor(boss)[0].sprite)} alt="공략 대상" /><small>{boss.name}</small></div>
                  {state.spouse&&<button className='npc-clean65' style={{position:'absolute',left:44,top:90}} onClick={()=>announce(state.assistedDay===state.day?'오늘 도착한 상품 한 개를 진열했어요.':night?'오늘도 수고했어요. 다음 전투에도 보호 마법을 걸게요.':'배송품이 오면 매일 한 개씩 진열할게요.')}><img style={{height:48}} src={art('demon-princess')} alt='배우자 루나'/></button>}<div className="counter"><span className="plaque counter-name">거래 카운터</span></div>{["left","right"].map(side=><div key={side} className={`counter-gate ${side} ${night?"open":"closed"}`} title={night?"열림":"공략 후 열림"}/>)}{(badges.pizza&&decor.pizza||badges.banana&&decor.banana)&&<div className="reward-sign plaque">{badges.pizza&&decor.pizza?'🍕 ':''}{badges.banana&&decor.banana?'🍌 ':''}{state.shopName}</div>}{bananaVisit&&<button className="mystery-guest npc-clean65 proposal-banana" disabled={guestArrival<1} style={{top:272-92*guestArrival,left:200+40*guestArrival,transform:'scaleX('+(player.x<240?-1:1)+')'}} onClick={()=>Math.hypot(player.x-240,player.y-180)<56?setModal('bananaOffer'):announce('바나나에게 다가가세요.')}><img src={art('hero-11-0-0')} alt="바나나"/></button>}{guestHours&&<>{guestVisit(state)&&state.mysteryOrder?.day!==state.day&&<button className="mystery-guest npc-clean65" style={{top:272-92*guestArrival,left:200+40*guestArrival}} disabled={guestArrival<1} onClick={()=>setModal('bossClient')}><img src={art('hero-2-0-0')} alt='낯선 손님'/><span>낯선 손님 · {keyLabel(keybind.interact)}</span></button>}{stats(state).dryDays+(stats(state).dailySales===0?1:0)>=5&&<button className="quiet-guest npc-clean65" style={{top:272-92*guestArrival,left:200-100*guestArrival}} disabled={guestArrival<1} onClick={()=>setModal('emptyShop')}><img src={art('hero-4-0-0')} alt='방문객'/><span>방문객 · {keyLabel(keybind.interact)}</span></button>}</>}
                  <div className="shop-door"><img src={art('side-door')} alt="창고 출입문"/><span className="plaque door-name">창고</span></div>
                  <div className="entrance frame"><small>{night?"마을로 나가기 ↓":"입구"}</small></div>{night&&<div className="night-walk-guide">↓ 카운터를 지나 입구로 이동</div>}
                  <PlayerSprite player={player} state={state}/>
                  {rescuing&&<div className="visitor rescue-visitor" style={{left:200,top:rescueElapsed<1500?272-94*Math.min(1,rescueElapsed/1500):rescueElapsed<3700?178:178+102*Math.min(1,(rescueElapsed-3700)/1500)}}>
                    <img className="sprite" src={art(`poor-${rescueElapsed<1500?'back':'front'}-${rescueElapsed>=1500&&rescueElapsed<3700?0:Math.floor(rescueElapsed/160)%2}`)} alt="은혜를 갚으러 온 손님"/>
                    {rescueElapsed>=1500&&rescueElapsed<3700&&<div className="bubble frame rescue-speech"><strong>거지</strong><span>이 돈으로 자리세를 내세요.</span><span>{rescueEvent.amount} G 대신 납부</span></div>}
                  </div>}
                  {visitors.map(hero=>{const patiencePercent=patiencePct(hero),mood=patiencePercent>60?0:patiencePercent>30?1:2;return (
                    <div key={hero.uid} className="visitor multi-visitor" style={{ left: hero.x, top: hero.y }}>
                      <VisitorSprite hero={hero} mood={mood}/>
                      {hero.phase==='leave'&&hero.carried&&<span className="carried-item"><Icon item={hero.carried} designs={state.designs}/></span>}
                      {hero.phase === 'wait' && (
                        <div className="bubble frame">
                          <strong>{hero.name} · {hero.personality}</strong>{!hero.poor&&<span>직업: {hero.job||JOBS[hero.i]}</span>}
                          {hero.pig&&<span>배고파요.</span>}<span>선호: {preferenceText(hero)}</span><span>{state.eye ? wallet(hero,state.eye) : '??? G'}</span>
                          <div className="segments">
                            {Array.from({ length: 10 }).map((_, i) => <i key={i} style={{ background: patiencePercent > i * 10 ? (patiencePercent > 40 ? '#89c96d' : patiencePercent > 20 ? '#ddb45b' : '#d95a5a') : '#332421' }} />)}
                          </div>
                        </div>
                      )}
                      {hero.phase === 'leave' && hero.line && (<div className="bubble frame leave-line"><strong>{hero.name}</strong><span>{hero.line}</span></div>)}
                    </div>
                  )})}
                </>
              ) : room==='deliveryYard' ? (<>
                <div className='delivery-yard-wall'/><div className='town-title plaque'>창고 뒤 배송 마당</div>
                <div className='delivery-yard-fence left'/><div className='delivery-yard-fence right'/>
                <div className='delivery-yard-path'/><div className='delivery-yard-lamp left'/><div className='delivery-yard-lamp right'/>
                <div className='delivery-platform frame'><b>배송 수령대</b>{readyParcels(state).length>0?<div className='parcel-crates'>{Array.from({length:Math.min(4,readyParcels(state).reduce((n,o)=>n+o.qty,0))},(_,i)=><img key={i} src={art('crates')} alt='배송 상자'/>)}</div>:<div className='parcel-empty'>아직 도착한 상자가 없다.</div>}<small>{readyParcels(state).reduce((n,o)=>n+o.qty,0)}개 도착 · 운반 {carriedCount(state)}/{carryLimit(state)} · E</small></div>
                {tunnelReady&&<div className='yard-tunnel frame'>땅굴 →</div>}<div className='delivery-yard-info plaque'>주문 배송 · {night?'야간':'주간'}</div><div className='adventure-exit plaque'>창고로 돌아가기 ↓</div><PlayerSprite player={player} state={state}/>
              </>) : room==='weddingHall' ? (<><WeddingHall region={townRegion} attended={!!state.wedding?.attended} onAttend={()=>{if(weddingPending)setModal('wedding')}}/><PlayerSprite player={player} state={state}/></>) : room==='town' ? (<>
                <ForestBorder town/><div className="town-title plaque">{daylight64?'낮의 마을':'밤의 마을'} · {regions[townRegion].name}</div>{state.fridge&&(oldTown||townRegion===1)&&<div className="town-tracks" aria-label="타이어 자국"/>}
                {[{x:125,name:'공식 상회',sub:'상품 구매 · 정가 매각 · 이전'},{x:595,name:'결혼식장',sub:weddingPending&&townRegion===weddingRegion?'초대받은 결혼식':'오늘은 조용하다'}].map(v=><div className="town-building" key={v.name} style={{left:v.x}}><div className="town-roof"/><b>{v.name}</b><span>{v.sub}</span><div className="town-door"/></div>)}
                <div className='alley-entrance'><div className='alley-paving'/><div className='alley-side left'/><div className='alley-side right'/><span className='plaque'>밀매상 골목 ↑</span></div><div className='player-shop town-building' style={{left:92,top:288,width:132,height:92}}><div className='town-roof'/><b>{atHome?(state.shopName.endsWith('상점')?state.shopName:state.shopName+' 상점'):'이전 상점터'}</b><span>{atHome?state.playerName+'의 상점':'이사하여 비어 있다'}</span><div className='town-door'/></div><div className='taxi-stop frame'><img src={art('taxi')} alt='마을 이동 택시'/><b>택시 · E</b><small>지역 이동</small></div>
                <div className="town-fountain"><div className="fountain-water"/><div className="fountain-column"/><i/><i/><i/>{archive.lastCustomer&&townRegion===(archive.lastCustomer.region??0)&&<div className="gold-statue"><img src={merchantSprite('front',0,archive.lastCustomer.appearance||{hair:0,shirt:0,skin:0})} alt="상인의 황금 동상"/><b>{archive.lastCustomer.playerName||'위대한 상인'}</b><small>{archive.lastCustomer.shopName||'LAST SHOP'}</small></div>}</div>{[[35,175],[230,155],[490,155],[675,175],[125,350],[360,370],[675,350]].map(([x,y])=><div className="town-lamp" key={x+'-'+y} style={{left:x,top:y}}><i/></div>)}
                {!tutorial&&!endless&&night&&atHome&&(partnerAvailable(state)||partnerActive(state)||state.partner?.status==='rivalWon')&&<div className='partner-npc' style={{left:230,top:330}}><img src={art('hero-0-0-0')} alt='동업 용사'/><small className='plaque'>용사 · E</small></div>}{viewedWedding?.attended?<div className="couple-house built-house"><div className="couple-roof"/><div className="couple-door"/><b>{townRegion===0?'용사와 마왕의 딸의 집':'용사와 왕가의 신부의 집'}</b>{viewedWedding.departureDay===state.day?<><div className='taxi-car'><img src={art('taxi')} alt='마왕의 딸과 아이가 탄 택시'/></div><small>마왕의 딸과 아이가 마왕성으로 향한다.</small></>:viewedWedding.argumentDay===state.day?<><div className="couple-people"><img src={art('hero-0-0-0')}/><img src={art('demon-princess')} alt='마왕의 딸'/></div><small>"우리 잠깐 시간을 갖는 게 좋겠어."</small></>:viewedWedding.departureSeen&&state.day<=viewedWedding.departureDay?<small>집이 조용하다.</small>:<div className="couple-people"><img src={art('hero-0-0-0')}/><img src={art('demon-princess')} alt='마왕의 딸'/>{townRegion===0&&viewedWedding.departureSeen&&<small>마왕의 딸이 돌아왔다.</small>}</div>}</div>:<div className='couple-house vacant-lot'><b>빈 집터</b><small>아직 아무도 살지 않는다.</small></div>}
                <CityLife room='town' region={townRegion}/><WanderingResidents people={wandering} appearance={state.appearance}/><div className='road-sign frame'>마을 입구 ↓</div><PlayerSprite player={player} state={state}/>
              </>) : ['crossroads','castle','bananaCastle','city','facility','pigVillage'].includes(room) ? <><div className='town-title plaque'>{({crossroads:'마을 밖 갈림길',castle:'마왕성',bananaCastle:'ㅂ.난의 성',city:'새로운 도시',facility:facility?.name,pigVillage:'돼지 마을'})[room]}</div>{room==='crossroads'?<><ForestRoad revealed={state.fridge&&(oldTown||townRegion===1)} rear={oldTown&&!endless&&rearPathOpen(state)}/>{oldTown&&!endless&&rearPathOpen(state)&&<div className='rear-path-sign plaque'> </div>}<div className='signpost sign-left' aria-label='왼쪽 표지판'><span>← {townRegion>1?leftName(townRegion):''} · E</span></div><div className='signpost sign-broken' aria-label='부서진 표지판'><i/><span>… · E</span></div><div className='signpost sign-right' aria-label='오른쪽 표지판'><span>{townRegion>1?'→ 잠김':'→ · E'}</span></div></>:room==='facility'?<><div className='facility-counter frame'><b>{facility?.name}</b><img src={art('hero-5-0-0')} alt='직원'/><small>직원 · E</small></div><div className='facility-furniture left'><span>{facility?.name==='카페'?'☕':facility?.name==='수리점'?'⚙':'▤'}</span></div><div className='facility-furniture right'><span>{facility?.name==='카페'?'☕':facility?.name==='수리점'?'▣':'▤'}</span></div></>:room==='pigVillage'?<><div className='road-gate frame' style={{left:240}}><img src={art('pig-0')} alt='돼지 왕'/>돼지 왕 · E</div><WanderingResidents people={wandering} appearance={state.appearance}/></>:room==='city'?<><CityLife room='city' region={townRegion}/><WanderingResidents people={wandering} appearance={state.appearance}/></>:room==='bananaCastle'?<><div className='road-gate frame' style={{left:240}}><img src={art('hero-11-0-0')}/>바나나 왕 ♛</div>{[[80,175],[160,175],[320,175],[400,175],[115,235],[365,235],[175,292],[305,292]].map(([x,y],i)=><div key={i} className='banana-knight' style={{left:x,top:y}}><img src={art('hero-11-0-0')}/><span className='item-icon icon-shield'/><small>바나나 기사</small></div>)}</>:<><div className='road-gate frame' style={{left:240}}><img src={art(enemiesFor(bossFor(bossDate(boss.g),state.patternSeed,false,state.region))[0].sprite)}/>{castleRear?'마왕성 뒷문 · E':'마왕의 왕좌'}</div>{!castleRear&&castleFields(guardPhase).map((r,i)=><div key={i} className='magic-lane' style={{left:r.x,top:r.y,width:r.w,height:r.h}}/>)}{!castleRear&&[0,1,2,3,4,5].map(i=><div key={i} className='magic-guard' style={{left:i%2?455:25,top:173+Math.floor(i/2)*43}}><img src={art('minion-0')}/></div>)}{state.region>0&&<div className={'castle-tech-decoration tech-region-'+state.region} aria-hidden='true'><i/><i/><i/><i/></div>}<div className='castle-era plaque' style={{color:eras[state.region].color}}>{eras[state.region].name} · {eras[state.region].tech}</div><div className='castle-guide plaque'>{castleRear?'뒷문 · 왕가의 이야기':'정문 · 수호 기사 3연전'}</div></>}<div className={'adventure-exit plaque '+(room==='crossroads'?'north-exit':'')}>{room==='crossroads'?'마을로 ↑':'돌아가기 ↓'}</div><PlayerSprite player={player} state={state}/></> : room==='official' ? (<><div className="town-title plaque">공식 상회 · {regionGrade(marketRegion)} 장비</div><div className="guild-zone shops-zone" aria-hidden="true"/><div className="guild-zone services-zone" aria-hidden="true"/><div className="guild-zone-title guild-shop-title">상품 판매 구역</div><div className="guild-zone-title guild-service-title">상회 안내 구역</div>{stalls.map((d,i)=><div className="bazaar-stall frame multi-stall guild-stall" style={{left:d.x,top:d.y,width:96}} key={d.name}><img src={art('crates')} alt="상품"/><img src={art(`hero-${i}-0-0`)} alt="상인"/><span className="plaque">{d.name} · E</span></div>)}{officialBoards.map(b=><div key={b.action} className="guild-board frame" style={{left:b.x,top:b.y,width:b.w,height:b.h}}><b>{b.label} · E</b><small>{b.sub}</small></div>)}<div className="guild-relocation" style={{left:relocationDesk.x,top:relocationDesk.y,width:relocationDesk.w,height:relocationDesk.h}}><img src={art('custom-1-0-0-front-0')} alt="이사 담당 NPC"/><div className="guild-npc-desk"/><span className="plaque">이사 담당자 · E</span><small>상점 이전 / 정가 매각</small></div><div className="return-door bazaar-exit"><img src={art('return-door')} alt="마을 복귀"/><span className="plaque">마을로</span></div><PlayerSprite player={player} state={state}/></>) : room==='secret' ? (<><div className="town-title plaque">숨겨진 공간</div>{oldWomanAvailable&&<div className="secret-npc frame"><img src={art('fridge')} alt="비밀 상점"/><span>비밀 상점 · E</span></div>}<div className="secret-altar-map frame"><DemonArmor count={(state.altarSlots||[]).length} className="altar-avatar"/><b>마왕의 제단</b><small>{state.secretRoute==='open'?'E · 봉헌':'잠겨 있음'}</small></div><div className="return-door bazaar-exit"><img src={art('return-door')} alt="뒷문 복귀"/><span className="plaque">뒷문으로</span></div><PlayerSprite player={player} state={state}/></>) : room==='bazaar' ? (<><div className="bazaar-title plaque">골목 시장</div>{dealers.map(d=><div key={d.i} className="bazaar-stall frame multi-stall" style={{left:d.x,top:d.y,width:96}}><img src={art('crates')} alt="시장 매대"/><img src={art(`hero-${(d.i+4)%6}-0-0`)} alt="상인"/><span className="plaque">{d.name}</span></div>)}<div className="bazaar-decor frame">시장 매물 · DAY {state.day} · 상인 {dealerCount}명</div><div className="element-board frame">속성 상성표 · E<br/>내일의 공략 정보</div>{tunnelReady&&atHome&&<div className='tunnel-return frame'>창고 지하 통로 ↓</div>}<div className="tunnel-builder frame"><img src={art('hero-2-0-0')} alt="지하 통로 공사인부"/><span>지하 통로 공사인부 · E</span><small>{Math.min(500,state.tunnelFund||0)}/500 G</small></div><div className="return-door bazaar-exit"><img src={art('return-door')} alt="마을 복귀"/><span className="plaque">마을로</span></div><PlayerSprite player={player} state={state}/></>) : (
                <>
                  <div className="warehouse-title frame"><small>창고</small></div>
                  <div className="warehouse-crates"><img src={art('crates')} alt="재고 상자"/><small className="plaque">재고 보관함</small></div>
                  {state.computer&&<div className='warehouse-device computer-device'><img src={art('computer')}/><small>{state.computerBroken?'컴퓨터 고장':'컴퓨터 · '+keyLabel(keybind.interact)}</small></div>}{state.phone&&<div className='warehouse-device phone-device'>☎<small>전화기 · {keyLabel(keybind.interact)}</small></div>}<div className='delivery-door frame'><img src={art('return-door')} alt='배송 마당 출입문'/><b>뒷문 ↓</b><small>{readyParcels(state).reduce((n,x)=>n+x.qty,0)}개 도착</small></div>{state.fridge&&<div className="warehouse-computer"><img src={art('fridge')} alt="김치 냉장고"/><small className="plaque">김치 냉장고</small></div>}
                  <div className="warehouse-book"><img src={art('book')} alt="도감"/><small className="plaque">용사 도감</small></div>
                  <div className={"forge-station "+(badges.smith&&decor.smith?"gold-anvil":"")}><img src={art("anvil")} alt="모루"/><span className="plaque">모루</span></div><div className="warehouse-exit return-door"><img src={art('return-door')} alt="상점 복귀 출입문"/><span className="plaque">상점으로</span></div>
                  <PlayerSprite player={player} state={state}/>
                </>
              )}
            </div>
          </div>

          <footer>
            <div className="frame">현재 위치: {room === 'shop' ? '상점' : room==='bazaar'?'골목 시장':room==='town'?'밤의 마을':room==='official'?'공식 상회':room==='secret'?'???':({crossroads:'갈림길',castle:'마왕성',bananaCastle:'ㅂ.난의 성',city:'새로운 도시',facility:facility?.name,pigVillage:'돼지 마을',deliveryYard:'창고 뒤 배송 마당'})[room]||'창고'}</div>
            <div className="frame">상호작용 ({keyLabel(keybind.interact)}): {nearby ? ({ facilityEntry:'건물 입장',facilityBack:'건물 나가기',facilityService:'직원과 대화',pigVillage:'돼지 마을',pigAudience:'돼지 왕',cityTalk:'주민과 대화',taxi:'택시',signLeft:'왼쪽 표지판',signBroken:'부서진 표지판',signRight:'오른쪽 표지판',roadLocked:'잠긴 길',crossroads:'마을 밖',roadBack:'마을 복귀',castle:'마왕성',castleRear:'마왕성 뒷문',rearAudience:'뒷문 이야기',bananaCastle:'ㅂ.난의 성',city:'새로운 도시',cityBack:'갈림길 복귀',castleBack:'갈림길 복귀',castleAudience:'마왕에게 도전',bananaAudience:'바나나와 대화',devices:'전자제품 상점',computer:'컴퓨터 주문',phone:'전화 주문',delivery:'배송 상자 수령',deliveryEntry:'배송 마당으로 이동',deliveryBack:'창고로 복귀',warehouse: '창고로 이동', exit: '상점으로 복귀', trade: '용사 응대', board: '마왕 게시판', stock: '재고 보관함', market:'상품 상인',official:'공식 상회 입장',officialExit:'마을 복귀',office:'이사 담당자',elements:'속성 상성표',town:'마을로 나가기',townExit:'내 상점으로',secretEntry:'???',secretExit:'창고 복귀',altar:'마왕의 제단',fridge:'김치 냉장고',wedding:'결혼식장', codex: '용사 도감', oldWoman:'노파와 대화',secretPath:'노파 상점 · 비밀 통로',dealer: '밀매상 거래', forge:'모루',bazaar:'밀매상 골목',bazaarExit:'마을 복귀',tunnelBuilder:'지하 통로 공사',bazaarTunnel:fieldTrade?'연결된 밀매상 땅굴':'비밀 통로 · 골목 시장',tunnelReturn:'창고 지하 통로' }[nearby]) : '없음'}</div>
            <div className="frame">파티 {state.party.length}/{boss.party} 명</div>
            <div className="frame">현재 방문객 {visitors.length+Number(rescuing)}/3명</div>
            <div className="frame">오늘 방문객 {state.dailyVisitors||0}명 · 누적 {state.totalVisitors||0}명</div>
            {room==='shop'&&!modal&&!rescuing&&player.y>=103&&waitingVisitors.filter(v=>Math.abs(v.x-player.x)<75).map(v=><button key={v.uid} onClick={()=>open('trade',v.uid)}>{v.name} · {patiencePct(v)}% 응대</button>)}
            {state.lootItems.length > 0 && <div className="frame">전리품 {lootCount(state.lootItems)}개 보관 중</div>}
          </footer>

          {saveError&&<p className="notice frame">저장 공간 부족 또는 브라우저 저장 차단: 현재 진행을 저장하지 못했습니다.</p>}{note && <p className="notice frame">{note}</p>}
        </>
      )}

      {dawn&&<div className="dawn-overlay" role="status"><div className="celestial-orbit"><span className="orbit-moon">☾</span><span className="orbit-sun">☀</span></div><h2>DAY {dawn}</h2><p>새로운 하루가 시작됩니다</p></div>}
      {modal && (
        <div className="overlay">
          <section className={`dialog frame ${modal==='dealer'?'dealer-dialog':modal==='altar'?'altar-dialog':modal==='forge'?'forge-dialog':modal==='world64'?'world64-dialog':''}`}>
            <div className="heading">
              <h2>
                {({facilityService:facility?.name||'시설',pigAudience:'돼지 왕',cityTalk:townSpeaker?.name||'주민',partner:'동업 용사와 대화',taxi:'마을 이동 택시',signLeft:'왼쪽 표지판',signBroken:'부서진 표지판',signRight:'오른쪽 표지판',debug62:'시스템 콘솔',settings:'환경 설정',moving:'상점 이전',archive:'엔딩 아카이브',records:'무한 모드 최고 기록',inventory:'인벤토리',devices:'전자제품 상점',computer:'컴퓨터 주문',phone:'전화 주문',delivery:'배송 수령대',castleAudience:'마왕성 정문',rearAudience:'마왕성 뒷문',bananaAudience:'바나나 왕의 심문'})[modal]}{({revengeStory:'돌아올 수 없는 길',partner:'동업 용사',partnerRival:'마왕의 딸',partnerResult:'이루지 못한 사랑',taxiCinema:'밤의 마을',endingReplay:'엔딩 다시 보기',achievements:'도전과제',castleChoice:'마왕의 왕좌',bossClient:'낯선 손님',emptyShop:'마지막 방문객',trueShop:'마지막 장부'})[modal]}{modal==='custom'&&'캐릭터 만들기'}{modal==='avatarEdit'&&'외형 편집'}{modal === 'trade' && '손님 응대'}
                {modal === 'board' && '마왕 게시판'}
                {modal === 'stock' && '재고 보관함'}
                {modal === 'market' && stalls[officialIndex].name}{modal==='office'&&'상회 이사 담당자'}{modal==='elements'&&'속성 상성표'}{modal==='wedding'&&'결혼식장'}{modal==='fridge'&&'김치 냉장고'}
                {modal === 'codex' && '용사 도감'}
                {modal === 'help' && '도움말'}
                {modal === 'skill' && '스킬'}
                {modal === 'battle' && '마왕성 공략전'}
                {modal === 'loot' && '전리품 매입'}{modal === 'dealer' && '밀매상 시장'}{modal==='forge'&&'대장장이 모루'}{modal==='tunnel'&&'지하 통로 공사'}
                {modal==='oldWoman'&&'수수께끼의 노파'}{modal==='secretPath'&&'노파의 비밀 상점'}{modal==='altar'&&'마왕의 제단'}{modal === 'ending' && '엔딩'}
              </h2>
              {!['moving','battle', 'ending', 'loot','bananaAudience','castleAudience','castleChoice','bossReveal','taxiCinema','partnerResult','partnerRival','revengeStory','royalOffer','bananaOffer','world64','customer64','intro64'].includes(modal) && <button onClick={() => story64&&['forge','altar','oldWoman','secretPath','inventory','taxi','dealer'].includes(modal)&&w64.exploring?setModal('world64'):modal==='endingReplay'?setModal('archive'):setModal(['archive','records','achievements','endingReplay'].includes(modal)&&screen==='shop'&&state.ended?'ending':'')}>닫기</button>}
            </div>

            {modal==='intro64'&&<div className='w64-intro'><h2>LAST SHOP</h2><p>당신은 누군가에게 마지막 상점이 될 수 있습니다.</p><p>그러나 그 누군가가 누구인지는, 당신에게 달려 있습니다.</p><button onClick={()=>setModal('')}>첫 번째 영업 시작</button></div>}
            {modal==='sail'&&state.boat&&<><h2>왕국 북해</h2><p>지도 끝까지 {6-(state.seaLeg||0)}해리</p><progress max="6" value={state.seaLeg||0}/><button onClick={()=>state.seaLeg>=5?specialEnd('worldEdge'):setData(s=>({...s,seaLeg:(s.seaLeg||0)+1}))}>북쪽으로 항해</button></>}{modal==='royalOffer'&&<><h2>왕의 방문</h2><p>그대의 상품은 품질이 탁월하군. 왕국에서 상점을 열어 주겠나?</p><button onClick={()=>{setData(s=>chooseFaction(s,'kingdom'));setModal('')}}>왕국 제안 수락 · 진영 확정</button><button onClick={()=>{setData(declineKing);setModal('');announce('오늘 밤 상점에서 바나나를 만나세요.')}}>거절</button></>}
            {modal==='bananaOffer'&&<><h2>바나나의 부탁</h2><p>우리도 좋은 물건이 필요해. 마왕 세력에서 함께해 줄래?</p>{['demon','neutral'].map(side=><button key={side} onClick={()=>{setData(s=>chooseFaction(s,side));setModal('')}}>{side==='demon'?'수락 · 마왕':'거절 · 중립'} 진영 확정</button>)}</>}
            {modal==='customer64'&&<div className='w64-intro'><h2>DAY {state.day} · 새로운 손님</h2><img src={art('minion-0')} alt='몬스터 손님' width='64' style={{imageRendering:'pixelated'}}/><p>상인님, 저희에게도 물건을 판매해 주시겠어요?</p><button onClick={()=>{setData(s=>chooseTrade(s,true));setModal('');announce('근무일 낮에는 용사, 밤에는 몬스터에게 판매합니다.')}}>판매한다 · 낮/밤 영업</button><button onClick={()=>{setData(s=>chooseTrade(s,false));setModal('')}}>{w64.faction==='demon'?'거절 · 마왕령 이전 후 몬스터만 (미이사 시 900 G, 부족하면 파산)':'거절 · 용사만'}</button><p>앞서 확정한 진영은 그대로 유지됩니다.</p></div>}
            {modal==='atlas653'&&<div className='atlas653'><h3>세계 지도 · 보기 전용</h3><MiniMap64 state={state}/><p>건물 밖으로 나가 직접 이동하세요.</p></div>}{modal==='world64'&&<World64 onSkipRest={()=>setData(s=>s.day!==state.day?s:skipRest(s,true,x=>restAdvance(x,ageLoot)))} keybind={keybind} state={state} setData={setData} onClose={()=>{if(w64.location!==w64.home)return;setData(s=>changeWorld(s,{exploring:false,location:world(s).home}));setRoom('shop');setPlayer({x:200,y:246,dir:'back',frame:0});setModal('');keys.current.clear()}} onService={(service,id)=>{if(!canExplore(state)&&!canPurchase(state)){announce('영업 후 이용할 수 있습니다.');return}if(service==='witchQuest'&&oldWomanAvailable){
      setData(s=>({...s,oldTalkDay:s.oldTalkDay??s.day}))
      setModal(state.secretRoute==='open'?'secretPath':'oldWoman');return
    }
    if(service==='taxiWorld'){specialEnd('taxiWorld');return}
    if(service==='coffee'){setData(s=>coffee(s));announce('커피 · 5분간 이동속도 +35%');return}
    if(service==='devices'){setModal('devices');return}
    if(service==='sail'&&state.boat){setModal('sail');return}
    if(service==='taxi'){setModal('taxi');return}
    if(service==='bananaAudience'){setBananaStage(0);setModal('bananaAudience');return}
    if(service==='partner'){if(partnerAvailable(state)||partnerActive(state)||state.partner?.status==='rivalWon')setModal('partner');else announce('지금은 동업할 수 없습니다.');return}
    if(service==='castleAudience'){if(shopRegion(state)===1&&!castleGearReady(state)){specialEnd('guarded');return}setCastleRear(false);setModal('castleAudience');return}
    if(service==='rearAudience'){if(rearPathOpen(state)){setCastleRear(true);setModal('rearAudience')}else announce('아직 왕가의 일이 끝나지 않았다.');return}
    if(service==='fieldDealer'){
      const d=dealers67.find(m=>m.id===id)
      if(!d)return
      if(discoverMarket(state,id)!==state){
        setData(s=>discoverMarket(s,id))
        announce(d.name+'에게 가는 땅굴이 열렸습니다.')
      }
      openMerchant(d)
      return
    }
    if(service==='bazaar'&&fieldTrade)return
    if(service==='wedding'&&(!weddingPending||townRegion!==weddingRegion)){announce('오늘은 결혼식 일정이 없습니다.');return}const dest={official:['official',240,282],bazaar:['bazaar',240,282],wedding:['weddingHall',240,280]}[service];if(!dest)return;setData(s=>changeWorld(s,{exploring:false,location:world(s).home}));setRoom(dest[0]);setPlayer({x:dest[1],y:dest[2],dir:'back',frame:0});setModal('');keys.current.clear()}} onForge={()=>{setDesignOpen(false);setModal('forge')}} onAltar={()=>setModal('altar')} onInventory={()=>setModal('inventory')} onWarFinish={()=>{if(w64.war?.done)setData(finishWar)}}/>}
            {modal==='facilityService'&&facility&&<div className='frame facility-panel'><h3>{facility.name}</h3>{facility.name==='카페'?<><p>커피 · 5분간 이동속도 +35%</p><button disabled={state.gold<COFFEE_COST} onClick={()=>{setData(s=>coffee(s));announce('커피를 마셨다 · 이동속도 증가')}}>커피 {COFFEE_COST} G</button></>:facility.name==='수리점'?<><p>{state.computerBroken?'컴퓨터 수리 가능':'수리할 컴퓨터가 없습니다.'}</p><button disabled={!state.computerBroken||state.gold<REPAIR_COST} onClick={()=>setData(repair)}>컴퓨터 수리 {REPAIR_COST} G</button></>:facility.name==='전자제품 상점'?<button onClick={()=>setModal('devices')}>전자제품 구매</button>:facility.name==='도시 우체국'?<p>도착한 배송 {readyParcels(state).reduce((n,x)=>n+x.qty,0)}개 · 상점 뒷문에서 수령하세요.</p>:<><p>{facility.name}에 오신 것을 환영합니다.</p>{facility.name.includes('공방')&&atHome?<button onClick={()=>setModal('forge')}>모루 이용하기</button>:facility.name.includes('도서관')?<button onClick={()=>setModal('elements')}>속성 상성 자료 열람</button>:facility.name.includes('무역소')?<button onClick={()=>setModal('office')}>무역 및 상회 안내</button>:facility.name.includes('여관')?<p>여관 주인: 오늘도 수고하셨습니다. 편히 쉬어 가세요.</p>:facility.name.includes('연회장')?<p>집사: 다음 연회를 준비하고 있습니다.</p>:<p>연구원: 지역의 마도 기술을 연구하고 있습니다.</p>}</>}</div>}
            {modal==='pigAudience'&&<div className='frame pig-panel'><h3>돼지 왕</h3><img src={art('pig-0')} width='80' alt='돼지'/>{!pigAccess(state)?<p>돼지 왕: 우리 마을은 낯선 상인을 경계합니다. 돌아가 주세요.</p>:<><p>돼지 주민: 이 상인이 피자를 팔아 줬어요! · 돼지 왕: 환영합니다.</p><h3>음식 거래</h3>{state.items.filter(x=>food(x)&&unlocked(x,state.day)&&regionAllows(x,1)&&x.stock>0).map(x=><div className='stock frame' key={x.id}><Icon item={x}/>{x.name} · {x.stock}개<button onClick={()=>setData(s=>feedPig(s,x.id,false))}>판매 {x.price} G</button><button onClick={()=>setData(s=>feedPig(s,x.id,true))}>무료 증정</button></div>)}</>}<button onClick={()=>{setRoom('crossroads');setPlayer({x:55,y:211,dir:'side',frame:0});setModal('');keys.current.clear()}}>갈림길로 돌아가기</button></div>}
            {modal==='cityTalk'&&townSpeaker&&<div className='frame city-dialog'>{townSpeaker.robot?<RobotSprite/>:<img src={townSpeaker.mirror?merchantSprite('front',0,state.appearance):art(townSpeaker.sprite)} alt={townSpeaker.name}/>}<div><b>{townSpeaker.name}</b><p>{townSpeaker.line}</p>{townSpeaker.name===TECH_NAME&&<><button disabled={state.computer||state.gold<COMPUTER_COST} onClick={()=>setData(s=>buyTech(s,'computer'))}>{state.computer?'컴퓨터 설치 완료':`컴퓨터 구매 ${COMPUTER_COST} G`}</button><button disabled={state.debugTable||state.gold<TABLE_COST} onClick={()=>setData(s=>buyTech(s,'debugTable'))}>{state.debugTable?'코드표 구입 완료':`이진수 코드표 ${TABLE_COST} G`}</button>{state.debugTable&&<details><summary>코드표 확인</summary>{debugTable(state).map(x=><p key={x.id}>{x.name} : {x.code}</p>)}</details>}{state.computerBroken&&<button disabled={state.gold<REPAIR_COST} onClick={()=>setData(repair)}>컴퓨터 수리 {REPAIR_COST} G</button>}</>}</div></div>}
            {modal==='taxiCinema'&&<TaxiCinema onDone={()=>{setData(markDeparture);setModal('');keys.current.clear()}}/>}
            {modal==='partner'&&<div className='frame partner-dialog'><img src={art('hero-0-0-0')} alt='용사'/>{partnerAvailable(state)?<><p>용사: 마왕을 이기고 결혼해서 행복하게 살고 싶어!</p><button onClick={()=>{setData(recruit);setModal('')}}>나도 같이 가자.</button><button onClick={()=>setModal('')}>좋은 꿈이네.</button></>:partnerActive(state)?<><h3>동업 준비 · {partnerRemaining(state)}일 남음</h3><p>검, 방패, 갑옷 착용 {castleGearReady(state)?'완료':'필요'}</p><button disabled={!castleGearReady(state)} onClick={()=>startPartner(1)}>마왕을 이기러 가자!</button></>:<><p>상인은 한동안 아무 말도 하지 않았다.</p><button onClick={()=>specialEnd('unrequited')}>이 이야기를 마친다</button><button onClick={()=>setModal('revengeStory')}>복수의 길을 선택한다</button><button onClick={()=>setModal('')}>영업으로 돌아가기</button></>}</div>}
            {modal==='partnerRival'&&<div className='frame partner-dialog'><img src={art('demon-princess')} alt='마왕의 딸'/><p>두 동업자는 마왕의 딸에게 마음을 빼앗겼다.</p><p>마왕의 딸: 두 사람 모두 훌륭하군. 친선 결투로 실력을 보여줘.</p><button onClick={startRival}>용사와 경쟁한다</button></div>}
            {modal==='revengeStory'&&<><EndingPhoto id='lineage' snapshot={state} animated/><p>상인은 다시 마왕성으로 향했다. 화면이 천천히 어두워진다.</p><button onClick={()=>specialEnd('emptyKingdom')}>그 후의 이야기</button></>}
            {modal==='partnerResult'&&<EndingCinema auto={endingAuto} sound={battleSound} key='unrequited' id='unrequited' snapshot={state} onDone={()=>setModal('partner')}/>}
            {modal==='endingReplay'&&replayId&&<EndingCinema auto={endingAuto} sound={battleSound} archiveMode key={replayId} id={replayId} snapshot={archive[replayId]} onDone={()=>setModal('archive')}/>}
            {modal==='records'&&<div className='frame endless-records'><h3>내 최고 기록</h3><p>최다 공략 완료 {records.days||0}일</p><p>최다 승리 {records.wins||0}회</p><p>최고 보유 골드 {(records.gold||0).toLocaleString()} G</p><p>최다 판매 {records.sales||0}개</p><small>이 브라우저에 저장되는 개인 기록입니다. 온라인 순위는 아직 지원하지 않습니다.</small></div>}
            {modal==='moving'&&<MovingCinema onDone={()=>{setRoom('shop');setPlayer({x:200,y:118,dir:'front',frame:0});setModal('');keys.current.clear()}}/>}{modal==='guide67'&&<div className="frame"><h3>상점 운영 안내</h3>
              {guideSteps.map(([key,label])=><p key={key}>{state.guide67?.[key]?'✓':'○'} {label}</p>)}
              <button onClick={()=>{setData(s=>({...s,hideGuide67:!s.hideGuide67}));setModal('')}}>{state.hideGuide67?'목표 표시':'목표 숨기기'}</button>
            </div>}{modal==='layout67'&&<LayoutEditor value={w64.furniture} onSave={furniture=>setData(s=>learned(changeWorld(s,{furniture}),'layout'))} onClose={()=>setModal('')}/>}{modal==='settings'&&<div className='frame settings61'><label>효과음 <button onClick={toggleSound}>{battleSound?'ON':'OFF'}</button></label><label>소리 크기 {volume}%<input type='range' min='0' max='100' value={volume} onChange={e=>setVolume(Number(e.target.value))}/></label><label>엔딩 자동 넘김 <button onClick={()=>setEndingAuto(v=>!v)}>{endingAuto?'ON':'OFF'}</button></label><h3>키 설정</h3>{Object.entries({up:'위로',down:'아래로',left:'왼쪽',right:'오른쪽',interact:'상호작용'}).map(([a,label])=><label key={a}>{label}<button type='button' aria-pressed={bindingAction===a} onClick={()=>{keys.current.clear();setBindingAction(a);setBindingNotice('사용할 키를 누르세요 · Esc 취소')}}>{bindingAction===a?bindingNotice:keyLabel(keybind[a])}</button></label>)}<button onClick={()=>{setBindingAction(null);setKeybind({...DEFAULT_KEYS});keys.current.clear()}}>기본 키 복원</button></div>}{modal==='archive'&&<><div className='frame archive-auto61'><b>자동 넘김</b><button aria-pressed={endingAuto} onClick={()=>setEndingAuto(true)}>ON</button><button aria-pressed={!endingAuto} onClick={()=>setEndingAuto(false)}>OFF</button></div><div className="archive-grid">{ENDINGS.map(([id,title,clue,description],i)=><div className="frame archive-entry" key={id}><b>END {i+1} · {archive[id]?title:'???'}</b><small>{archive[id]?archive[id].day?'발견 · DAY '+archive[id].day:'발견 완료':'미발견'}</small>{archive[id]&&<><EndingPhoto id={id} snapshot={archive[id]}/><p>{description}</p>{id==='bananaLost'&&<small className='costume-unlock'>특별 의상 · 바나나 해금</small>}<small>{archive[id].playerName||'상점주인'} · {archive[id].shopName||'LAST SHOP'}</small><button onClick={()=>{setReplayId(id);setModal('endingReplay')}}>다시 감상</button></>}{!archive[id]&&<div className='locked-photo'>?</div>}{!archive[id]&&clue&&<><button className='tiny-hint' onClick={()=>setHint(hint===id?null:id)}>{hint===id?'단서 접기':'작은 단서'}</button>{hint===id&&<small>{clue}</small>}</>}</div>)}</div></>}
            {modal==='achievements'&&<><p>달성 {ACHIEVEMENTS.filter(a=>badges[a[0]]).length}/{ACHIEVEMENTS.length} · 본편과 무한 모드에서 달성 · 브라우저에 영구 저장</p><div className="achievement-grid">{ACHIEVEMENTS.map(([id,title,desc,test,reward])=><div key={id} className={'frame achievement-entry '+(badges[id]?'achieved':'')}><b>{badges[id]?'★':'◇'} {title}</b><small>{desc}</small><small>{badges[id]?'달성 완료':'미달성'}</small>{reward&&<button disabled={!badges[id]} onClick={()=>setDecor(d=>({...d,[id]:!d[id]}))}>{reward} · {decor[id]?'사용 중':'장착'}</button>}</div>)}</div></>}
            {modal==='castleChoice'&&<><h3>마왕이 상인의 결투를 인정했다.</h3><button onClick={()=>specialEnd('castle')}>공략을 마친다</button><button onClick={()=>specialEnd('bossHire')}>일자리를 제안한다</button></>}
            {modal==='bossClient'&&<><p>낯선 손님: 내일은 중요한 일이 있네. 좋은 장비 하나 부탁하지.</p>{available.filter(x=>gearSlot(x)==='weapon'&&x.icon!=='icon-banana').map(x=><div className='stock frame' key={x.id}><Icon item={x}/>{x.name} · {x.price} G<button onClick={()=>{setData(s=>({...s,progress:{...tradeProgress(s,x,true,false),dailyServed:stats(s).dailyServed},mysteryOrder:{day:s.day,id:x.id},gold:s.gold+x.price,soldCount:s.soldCount+1,items:s.items.map(i=>i.id===x.id?{...i,stock:i.stock-1}:i)}));setModal('');announce('낯선 손님이 떠났다.')}}>판매</button></div>)}</>}
            {modal==='emptyShop'&&<><p>낯선 손님: 오래 기다렸어. 저쪽 세상에는 아직 열린 상점이 없지.</p><button onClick={()=>specialEnd('emptyShop')}>문을 연다</button></>}
            {modal==='trueShop'&&trueReady&&<><p>모든 장부가 하나로 이어진다.</p><button onClick={()=>{const next={...archive,trueShop:{day:0,photo:'trueShop',appearance:state.appearance,playerName:state.playerName,shopName:state.shopName}};setArchive(next);try{localStorage.setItem('lastshop_archive',JSON.stringify(next))}catch{}setModal('trueResult')}}>마지막 장부를 펼친다</button></>}
            {modal==='trueResult'&&<EndingCinema auto={endingAuto} sound={battleSound} key='trueShop' id='trueShop' snapshot={archive.trueShop} onDone={()=>setModal('archive')}/>}
            {modal==='bossReveal'&&<><h3>마왕이 어제 판매한 장비를 착용하고 나타났다.</h3><div className='stock frame'><img style={{width:70,imageRendering:'pixelated'}} src={art(enemiesFor(boss)[0].sprite)} alt='마왕'/>{state.items.find(x=>x.id===state.mysteryOrder?.id)&&<Icon item={state.items.find(x=>x.id===state.mysteryOrder?.id)} designs={state.designs}/>}</div><p>마왕: 앞으로도 내 장비를 맡아 주겠나?</p><button onClick={()=>specialEnd('bossClient')}>전속 상인 계약</button><button onClick={()=>{setData(s=>({...s,mysteryOrder:null}));setModal('')}}>거절하기</button></>}
            {modal==='inventory'&&<>{story64&&<ToolBench state={state} setData={setData}/>}<h3>착용 장비</h3>{[['weapon','무기'],['shield','방패'],['armor','갑옷']].map(([slot,label])=>{const x=state.items.find(x=>x.id===state.equipment?.[slot]);return <div className="stock frame" key={slot}>{label} · {x?<><Icon item={x} designs={state.designs}/>{x.name}<button onClick={()=>setData(s=>unwear(s,slot))}>벗기</button></>:'미착용'}</div>})}<p>개인 능력치: 체력 160 · 공격 {merchantMember(state).atk} · 방어 {merchantMember(state).def}</p><h3>착용 가능한 재고</h3>{available.filter(x=>gearSlot(x)).map(x=><div className="stock frame" key={x.id}><Icon item={x} designs={state.designs}/>{x.name} · {x.stock}개<button onClick={()=>setData(s=>wear(s,x.id))}>착용</button></div>)}</>}
            {modal==='devices'&&<>{Object.entries(DEVICE_COST).map(([k,c])=><div className="stock frame" key={k}>{k==='phone'?'전화기':'컴퓨터'} · {c} G<button disabled={state[k]||state.gold<c} onClick={()=>setData(s=>buyDevice(s,k))}>{state[k]?'설치 완료':'구매 및 설치'}</button></div>)}</>}
            {modal==='debug62'&&<div className='frame debug62'><h3>LAST SHOP // DEBUG</h3><p>DELIVERY MODULE ONLINE</p><form onSubmit={e=>{e.preventDefault();if(debugLock.current)return;const result=debugOrder(state,debugCode,Math.random());setDebugMessage(result.message);if(result.state!==state){debugLock.current=true;setData(result.state);if(result.state.ended)setModal('ending');else{setDebugCode('');setTimeout(()=>{debugLock.current=false},400)}}}}><label>ITEM CODE <input autoFocus inputMode='numeric' value={debugCode} maxLength={32} onChange={e=>setDebugCode(e.target.value)}/></label><button disabled={!state.debugTable||!debugCode}>EXECUTE ORDER</button></form><p role='status'>{debugMessage||(!state.debugTable?'CODE TABLE REQUIRED':'READY')}</p>{state.debugTable&&<details><summary>구입한 코드표</summary>{debugTable(state).map(x=><p key={x.id}>{x.name} : {x.code}</p>)}</details>}<button onClick={()=>open('computer')}>일반 컴퓨터 메뉴</button></div>}{modal==='computer'&&<><section className='frame'><b>전화기 · {PHONE_COST} G</b><button disabled={state.phone||state.gold<PHONE_COST||state.computerBroken} onClick={()=>setData(s=>buyTech(s,'phone'))}>{state.phone?'설치 완료':'전화기 구매 및 설치'}</button></section>{!tutorial&&!endless&&night&&state.day>=8&&(state.patternSeed+state.day)%5===0&&<button onClick={()=>setModal('metaFile')}>untitled.dat</button>}{endless&&<section className="frame"><h3>장거리 거래</h3>{oldWomanAvailable&&<button onClick={()=>setModal(state.secretRoute==='open'?'secretPath':'oldWoman')}>노파의 숲 · 포탈 연결</button>}<button disabled={state.gold<100000} onClick={()=>setData(s=>s.gold>=100000?finishEnding({...s,gold:s.gold-100000},'capital'):s)}>마왕성 매입 100,000 G</button></section>}{!tutorial&&<section className='frame travel-ticket'><h3>✈ 해외여행표</h3><p>언젠가 상점을 벗어나 넓은 세상을 여행하고 싶다면…</p><b>{TRAVEL_COST.toLocaleString()} G</b><button disabled={state.gold<TRAVEL_COST||state.ended} onClick={()=>{if(window.confirm('해외여행표를 구매하면 이번 영업을 마치고 해외여행을 떠납니다. 구매할까요?'))setData(buyTravelTicket)}}>해외여행표 구매</button><small>할인 쿠폰 적용 제외 · 즉시 발권</small></section>}<p>상품을 장바구니에 담으면 다음 날 창고 뒷문에 배송됩니다. 배송 기본 10% 할인, 쿠폰은 추가 적용됩니다.</p>{officialGoods(state.day,productRegion,false,state.secretRoute==='hungry').map(x=><div className="stock frame" key={x.id}><Icon item={x}/>{x.name} · 배송 {deliveryPrice(x)} G<button onClick={()=>setCart(c=>({...c,[x.id]:Math.max(0,(c[x.id]||0)-1)}))}>−</button><b>{cart[x.id]||0}</b><button onClick={()=>setCart(c=>({...c,[x.id]:Math.min(99,(c[x.id]||0)+1)}))}>+</button></div>)}<div className="frame checkout"><b>총 상품 수 {quote.count}개 · 총 결제 {quote.total} G</b><label><input type="checkbox" disabled={!couponAvailable(state)} checked={coupon&&couponAvailable(state)} onChange={e=>setCoupon(e.target.checked)}/> 15% 할인 쿠폰 {couponAvailable(state)?'사용 가능':'없음'}</label><small>쿠폰 {quote.applied?'적용':'미적용'} · 할인 전 {quote.subtotal} G</small><button disabled={!quote.count||state.gold<quote.total||(!endless&&state.day>=30)} onClick={()=>{setData(s=>afterSuccess(s,checkout(s,cart,coupon),'order'));setCart({});setCoupon(false);announce('주문 완료 · 내일 뒷문 배송')}}>결제하기</button></div></>}
            {modal==='delivery'&&<><p>도착한 상품 {readyParcels(state).reduce((n,x)=>n+x.qty,0)}개</p>{!readyParcels(state).length&&<p>수령할 상자가 없습니다. 배송 주문은 다음 날 아침 도착합니다.</p>}{readyParcels(state).map((x,i)=><p key={i}>{state.items.find(v=>v.id===x.id)?.name} · {x.qty}개</p>)}<p>운반 중 {carriedCount(state)} / {carryLimit(state)}개 · 창고에서 내려놓으세요.</p><button disabled={!readyParcels(state).length||carriedCount(state)>=carryLimit(state)} onClick={()=>{setData(pickUp);announce('배송 상자를 들었습니다. 창고 재고 보관함으로 옮기세요.')}}>상자 들기</button></>}
            {modal==='phone'&&<>{call?<><p>전화 주문: {call.name} 1개 · {call.price} G</p><button disabled={!state.items.some(x=>x.id===call.id&&x.stock>0)} onClick={()=>{setData(fulfillPhone);announce('전화 주문 완료')}}>주문 수락 및 판매</button></>:<p>오늘 받을 수 있는 전화 주문이 없습니다.</p>}</>}
            {modal==='bananaAudience'&&<div className='banana-scene frame'><div className='banana-court'><div className='banana-king'><span>♛</span><img src={art('hero-11-0-0')} alt='바나나 왕'/><b>바나나 왕</b></div><div className='banana-ring'>{Array.from({length:8},(_,i)=><div key={i}><img src={art('hero-11-0-0')} alt='바나나 기사'/><span className='item-icon icon-shield'/></div>)}<img className='surrounded-merchant' src={merchantSprite('front',0,state.appearance)} alt='포위된 상인'/></div></div>{bananaStage===0?<><h3>바나나 기사단이 상인을 포위했다!</h3><p>바나나 왕: 넌 누구냐?</p><button onClick={()=>setBananaStage(1)}>대답하기</button></>:!(state.bananaSold&&['hero','monster'].includes(w64.choice))?<><h3>바나나 왕: 바나나 빔!</h3><div className='banana-transform'>✨ <img src={art('hero-11-0-0')} alt='바나나로 변신한 상인'/> ✨</div><p>상인은 바나나 빔에 의해 바나나 피조물이 되었다.</p><button onClick={()=>{setData(s=>finishEnding(s,'bananaLost'));setModal('ending')}}>결과 보기</button></>:bananaStage===1?<><h3>낯익은 바나나가 달려왔다!</h3><p>바나나! (왕이시여, 이 상인은 제게 바나나를 팔아 주었습니다!)</p><button onClick={()=>setBananaStage(2)}>다음</button></>:<><h3>바나나 군주: 음... 그런가.</h3><button onClick={()=>{setData(s=>finishEnding({...s,bananaShop:true},'bananaFree'));setModal('ending')}}>다음</button></>}</div>}
            {modal==='castleAudience'&&<><h3>마왕성 정문 · 수호 기사단</h3>{state.gold>=100000&&<button onClick={()=>{if(window.confirm('마왕성을 100,000 G에 인수할까요?')){setData(s=>finishEnding({...s,gold:s.gold-100000},'capital'));setModal('ending')}}}>마왕성 매입 제안</button>}{castleGearReady(state)?<><p>검, 방패, 갑옷 착용 확인. 세 번의 수호 기사 전투를 통과한 뒤 마왕에게 일대일로 도전한다. 매 전투 시작 시 체력을 회복한다.</p><button onClick={()=>challengeCastle(1)}>첫 번째 전투 시작</button><button onClick={()=>castleReturn('갈림길로 돌아왔다.')}>돌아가기</button></>:<><p>장비가 부족해 기사단에게 패배했다. 검, 방패, 갑옷을 모두 착용한 뒤 다시 도전하세요.</p><button onClick={()=>castleReturn('장비 부족으로 도전 실패. 갈림길에서 부활했습니다.')}>갈림길에서 부활</button></>}</>}
            {modal==='rearAudience'&&<><h3>마왕성 뒷문</h3><p>{returned(state)?'마왕의 딸이 돌아왔다. 왕좌의 이야기가 끝을 향한다.':'아직 왕가의 일이 끝나지 않았다.'}</p>{canLineage(state)?<button onClick={()=>{setData(s=>finishEnding(s,rearChoice(s)));setModal('ending')}}>{rearChoice(state)==='bananaLast'?'바나나.':'마왕의 계승을 끝내기'}</button>:<p>아직 때가 아닌 듯하다.</p>}<button onClick={()=>{setRoom('crossroads');setCastleRear(false);setModal('');setPlayer({x:390,y:115,dir:'front',frame:0});keys.current.clear()}}>숲길로 돌아가기</button></>}
            {modal==='avatarEdit'&&<Customizer value={custom} change={setCustom} startLabel='현재 게임에 적용' start={()=>{setData(s=>({...s,appearance:selectAppearance(custom,archive)}));setModal('');announce('외형 변경 완료')}} sprite={merchantSprite} archive={archive}/>}{modal==='custom'&&<><div className='identity-fields frame'><label>주인공 이름<input maxLength={24} placeholder='상점주인' value={playerName} onChange={e=>setPlayerName(e.target.value)}/></label><label>상점 이름<input maxLength={24} placeholder='LAST SHOP' value={shopName} onChange={e=>setShopName(e.target.value)}/></label></div><Customizer value={custom} change={setCustom} start={()=>start(true,false,newMode)} sprite={merchantSprite} archive={archive}/></>}
            {modal==='taxi'&&<>{!tutorial&&!endless&&allVisited(state)&&guestDay(state.day)&&<button onClick={()=>specialEnd('taxiWorld')}>기사의 특별한 목적지</button>}<p>현재 마을: {regions[townRegion].name} · 내 상점: {regions[state.region].name}</p><p>한 번 해금한 마을만 이동할 수 있습니다. 택시 요금 200 G.</p>{regions.map((v,i)=><div key={i} className='stock frame'><b>{v.name}</b><button disabled={state.gold<200||i>state.region||i===townRegion} onClick={()=>{setData(s=>visit({...s,gold:s.gold-200},i));setVisitRegion(i);setModal('');setRoom('town');setPlayer({x:615,y:270,dir:'side',frame:0});keys.current.clear();announce(v.name+'에 도착했다.')}}>{i>state.region?'미해금':i===townRegion?'현재 마을':'이동'}</button></div>)}</>}
            {modal==='signLeft'&&<div className='frame'><h3>{'← '+leftName(townRegion)}</h3><p>{townRegion===1?'음식 거래가 활발한 마을.':state.playerName+': 비난의 성…? 글자가 이상하네.'}</p></div>}
            {modal==='signRight'&&<div className='frame'><h3>마왕성 →</h3><p>{townRegion>1?'이 지역의 마왕성 정문은 아직 개방되지 않았다.':'오른쪽 길로 이어진다.'}</p></div>}
            {modal==='signBroken'&&<div className='frame'><h3>부서진 표지판</h3><p>{state.playerName}: “왜 이 표지판만 없지? 흔적만 남아 있네.”</p>{state.fridge&&<p>“이 흔적은 어디까지 이어질까?”</p>}</div>}

            {modal === 'trade' && hero && (
              <div className="trade">
                <div className="portrait frame">
                  <img src={hero.poor||hero.pig||hero.monster?heroSprite(hero):art(`hero-${hero.i}-${mood}-0`)} alt="용사" />
                  <p>{hero.name}</p>
                  {!hero.monster&&state.retained?.[hero.i]&&<p>이전 장비 보유 · 내구도 {state.retained[hero.i].durability}/3</p>}{state.demonMerchant&&<p>마왕이 직접 운영하는 상점이라니!</p>}<p>{hero.personality} · {hero.job||JOBS[hero.i]}</p><p>인내심 {patiencePercent}%</p><progress max="100" value={patiencePercent}/><p>{hero.pig?'배고파요.':hero.greeting}</p>{hero.secondary&&<p>추가 희망 · {preferenceLabel[hero.secondary]}</p>}<p>선호: {preferenceText(hero)}</p>
                  <p>{state.eye ? wallet(hero,state.eye) : '??? G'}</p>
                </div>
                <div className="center frame">
                  <Tabs value={tab} change={v=>{setTab(v);const x=available.find(x=>v==='전체'||weaponGroup(x)===v);if(x){setItemId(x.id);setPrice(initialSale(x,productRegion))}}}/><select value={chosen?.id??""} onChange={(e) => { setItemId(Number(e.target.value)); const picked = state.items.find((x) => x.id === Number(e.target.value)); if (picked) setPrice(initialSale(picked,productRegion)) }}>
                    {!chosen&&<option value="" disabled>판매할 재고 없음</option>}{filtered(available).map((x) => <option key={x.id} value={x.id}>{hero.preference===x.icon?"★ ":""}{x.name} · 재고 {x.stock}</option>)}
                  </select>
                  {chosen && (
                    <>
                      <Icon item={chosen} designs={state.designs}/>
                      <p>{chosen.desc}</p>{!!chosen.atk && <p>공격력 {chosen.atk}</p>}{!!chosen.def && <p>방어력 {chosen.def}</p>}
                      <p>시장가 {chosen.price} G · 원가 {chosen.cost} G</p><p>{hero.poor?"어떤 물건이든 무료로 받을 수 있습니다.":isBanana(hero)?`바나나! · 평판 +${Math.round(bananaRatingBonus(chosen)*20)}%p`:likes(hero,chosen)?"★ 선호 상품":"원하는 종류가 아닙니다. 구매하지 않습니다."}</p>
                      <div className="frame haggle"><strong>{hero.poor?0:price} G</strong><div>인내심 {patiencePercent}%</div><progress max="100" value={patiencePercent}/><button disabled={hero.poor||!likes(hero,chosen)} onClick={raisePrice}>가격 증가 +{stepFor(chosen.price,state.haggle)} G</button>{state.eye>=4&&<small>현재 최대 허용가 {saleLimit(hero,chosen,state.rating,state.haggle)} G · 다음 인상 후 한도 {quoteRaise(hero,chosen,price,state.rating,state.haggle).limit} G</small>}</div>
                    </>
                  )}
                  {!hero.poor&&hero.oldItem&&<div className="frame used-offer"><b>기존 물건 매입 제안</b><Icon item={hero.oldItem}/><p>{hero.oldItem.name} · 남은 상태 {hero.oldItem.condition}%</p><label><input type="checkbox" checked={buyOld} onChange={e=>setBuyOld(e.target.checked)}/> {usedBuyPrice(hero.oldItem)} G에 매입하기</label>{buyOld&&<p>판매와 동시에 정산: {price-usedBuyPrice(hero.oldItem)>=0?'+':''}{price-usedBuyPrice(hero.oldItem)} G</p>}</div>}
                  <div className="trade-actions">
                    <button disabled={!chosen || !likes(hero,chosen) || !Number.isSafeInteger(price) || price<=0 || (buyOld&&hero.oldItem&&state.gold+price<usedBuyPrice(hero.oldItem))} onClick={() => finishTrade(true)}>{hero.poor?"무료로 증정":"판매하기"}</button>
                    {extra&&likes(hero,chosen)&&<><button disabled={!extra.affordable} onClick={()=>finishTrade(true,false,false,true)}>{extra.name} 포함 2개 판매 · {price+extra.amount} G{!extra.affordable?' · 예산 초과':''}</button></>}
                    {!hero.poor&&chosen&&likes(hero,chosen)&&<button disabled={price<=initialSale(chosen,productRegion)} onClick={()=>setPrice(p=>Math.max(initialSale(chosen,productRegion),p-stepFor(chosen.price,state.haggle)))}>가격 낮추기</button>}
                    {hero.pig&&food(chosen)&&<button onClick={()=>finishTrade(true,false,true)}>음식 무료로 주기</button>}<button onClick={() => finishTrade(false)}>그냥 보내기</button>
                  </div>
                </div>
                <div className="portrait frame">
                  <img src={merchantSprite('front',0,state.appearance,hero.poor?'sad':'smile')} alt="상점주인" />
                  <p>{state.playerName}</p>
                  <p>협상 중에도 인내심이 줄어듭니다.</p><h3>대기 손님</h3>{waitingVisitors.filter(v=>v.uid!==hero.uid).map(v=><p key={v.uid}>{v.name} · {v.personality} · {patiencePct(v)}%</p>)}
                </div>
              </div>
            )}

            {modal === 'board' && (
              <div className="boss">
                <img src={art(enemiesFor(boss)[0].sprite)} alt="공략 대상" />
                <div>
                  <h3>{boss.name} {boss.title ? `· ${boss.title}` : ''}</h3><p>오늘 속성: {boss.elementLabel} · {boss.isBoss?"마왕 출현일":"부하 공략일"}</p>
                  <p>적 {boss.count}명 · 전체 체력 {boss.hp} · 공격력 {boss.atk} · 방어력 {boss.def}</p>
                  <p>오늘 필요한 공략 인원: {boss.party}명</p>
                  <p>일반 공격: 매 턴 · 90%</p><p>{boss.pattern.name}: {boss.pattern.every}턴마다 · 성공률 {Math.round(boss.pattern.chance*100)}%</p><p>{boss.pattern.desc}</p>
                </div>
              </div>
            )}

            {modal==='stock'&&<div className='frame'><b>운반 중 {carriedCount(state)}/{carryLimit(state)}개</b><button disabled={!carriedCount(state)} onClick={()=>{setData(unload);announce('배송 상품을 재고에 넣었습니다.')}}>창고에 내려놓기</button></div>}
            {modal === 'stock' && (
              <>
                <Tabs value={tab} change={setTab}/>{filtered(available).map((x) => (
                  <div className="stock frame" key={x.id}>
                    <Icon item={x} designs={state.designs}/>
                    <span>{x.name}</span>
                    <span>{x.stock}개 · 시장가 {x.price} G{!regionAllows(x,productRegion)?" · 이전 지역 재고(판매 불가)":""}</span>
                  </div>
                ))}
                {!!state.usedItems?.length&&<><h3>중고품 보관함</h3>{state.usedItems.filter(x=>unlocked(x,state.day)&&localUsed(x,productRegion)).map(x=><div className="stock frame" key={x.uid}><Icon item={x}/><span>{x.name} · 상태 {x.condition}%</span><small>현재 추천: {dealerNames[Math.min(usedDealerIndex(x),dealerCount-1)]}</small></div>)}</>}
                {state.lootItems.length > 0 && (
                  <>
                    <h3>보관 중인 전리품 {state.fridge?'· 김치 냉장고 가동 중':''}</h3>
                    {groupLoot(state.lootItems).map((x, idx) => (
                      <div className="stock frame" key={`${x.id}-${idx}`}>
                        <LootIcon id={x.id} />
                        <span>{x.name}</span>
                        <span>{x.qty}개 · 개당 {x.value} G · {x.id==='trash'?'부패':state.fridge?'냉장 보존 중':state.day-x.acquiredDay>=3?`부패 위험 ${Math.min(100,30+5*(state.day-x.acquiredDay-3))}%`:`판정까지 ${Math.max(0,LOOT_AGE_LIMIT-state.day+x.acquiredDay)}일`}</span>
                      </div>
                    ))}
                  </>
                )}
              </>
            )}

            {modal==='office'&&<><p>공식 정가 매각과 상점 이전 · 각 상인도 전리품을 정가 매입합니다.</p><h3>공식 전리품 매각 · 정가 (평판 유지)</h3>{groupLoot(state.lootItems).map((x,i)=><div className="stock frame" key={i}>{x.name} · {x.qty}개 · 평균 개당 {x.id==='trash'?10:x.value} G <button onClick={()=>sellLoot(i,1,true)}>1개 판매</button><button onClick={()=>sellLoot(i,x.qty,true)}>전부 판매</button></div>)}<h3>상점 이전</h3><p>이전하면 해당 지역의 상품만 진열하고 판매합니다. 이전 지역 재고는 60% 가격으로 이사 담당자에게 매각할 수 있습니다.</p>{state.items.filter(x=>x.stock>0&&unlocked(x,state.day)&&!regionAllows(x,productRegion)).map(x=><div className="stock frame" key={x.id}><Icon item={x}/>{x.name} · {x.stock}개 <button onClick={()=>setData(s=>sellOldStock(s,x.id))}>전부 매각 {oldStockValue(x)*x.stock} G</button></div>)}{story64?<p>휴일에 이사 부지의 상점 앞 담당자에게 말을 걸면 이사를 확정할 수 있습니다. {state.day<5?'5일차부터 가능합니다.':w64.home!=='home'?'이미 이사를 완료했습니다.':'부지 도착 후 900 G로 이사할 수 있습니다.'}</p>:regions.map((r,i)=><div className="stock frame" key={r.name}>{r.name} · {regionGrade(i)} 등급 · 자리세 {r.rent} G <button disabled={weddingPending||i<=(state.region||0)||state.gold<r.cost} onClick={()=>{if(canMeetOldWoman(state)&&i>0&&!window.confirm("이사하면 첫 지역의 노파 상점과 제단을 이용할 수 없습니다. 이동할까요?"))return;setData(s=>i<=s.region||s.gold<r.cost?s:moveRegion(s,i,r.cost,rentFor(s.day,i)));setVisitRegion(null);setModal('moving');keys.current.clear()}}>{i===(state.region||0)?"현재 지역":r.cost+" G 이전"}</button></div>)}</>}
            {modal==='market'&&<><p>{regionGrade(marketRegion)} 등급의 무속성 장비와 일반 소모품을 판매합니다. 해금 알림이 나온 상품만 구매할 수 있습니다.</p><p>모루에서 속성을 부여할 수 있습니다. 등급은 상인이 있는 지역에 따라 달라집니다.</p>{officialGoods(state.day,marketRegion).filter(x=>stalls[officialIndex].icons.includes(x.icon)).length===0&&<p>아직 해금된 상품이 없습니다.</p>}{officialGoods(state.day,marketRegion).filter(x=>stalls[officialIndex].icons.includes(x.icon)).map(x=>(
                  <div className="stock frame" key={x.id}>
                    <Icon item={x} designs={state.designs}/>
                    <span>{x.name}</span>
                    <span>보유 {state.items.find(v=>v.id===x.id)?.stock||0}개 · 배송 예정 {(state.parcelOrders||[]).filter(o=>o.id===x.id&&o.day>state.day).reduce((n,o)=>n+o.qty,0)}개</span><span>도매가 {x.cost} G · {x.atk ? `공격 ${x.atk}` : x.def ? `방어 ${x.def}` : "기본 효과"}</span>
                    <button disabled={state.gold<x.cost} onClick={()=>setData(s=>s.ended||s.gold<x.cost||!officialGoods(s.day,marketRegion).some(v=>v.id===x.id)?s:{...s,gold:s.gold-x.cost,tutorialBought:tutorial||s.tutorialBought,items:s.items.map(v=>v.id===x.id?{...v,stock:v.stock+1}:v)})}>즉시 구매 {x.cost} G</button><button disabled={state.gold<deliveryPrice(x)||(!endless&&state.day>=30)} onClick={() => orderItem(x)}>배송 주문 {deliveryPrice(x)} G</button>
                  </div>
                ))}<h3>전리품 정가 매입</h3><p>공식 상인도 마왕 전리품을 정가로 매입합니다.</p>{!state.lootItems.length&&<p>보유 전리품이 없습니다.</p>}{groupLoot(state.lootItems).map((x,i)=><div className="stock frame" key={'market-loot-'+i}><LootIcon id={x.id}/><span>{x.name}</span><span>{x.qty}개 · 평균 개당 {x.id==='trash'?10:x.value} G</span><button onClick={()=>sellLoot(i,1,true)}>1개 판매</button><button onClick={()=>sellLoot(i,x.qty,true)}>전부 판매</button></div>)}</>}
            {modal==='elements'&&<><p>{night?'내일':'오늘'} 상대: {(night?tomorrow:boss).name} · {(night?tomorrow:boss).elementLabel}</p><h3>추천 속성: {elementNames[weakness((night?tomorrow:boss).element)]}</h3><table className="element-table"><thead><tr><th>공격 속성</th><th>냉기 적</th><th>화염 적</th><th>번개 적</th></tr></thead><tbody>{Object.keys(elementNames).map(a=><tr key={a}><th>{elementNames[a]}</th>{Object.keys(elementNames).map(b=><td key={b} className={beats[a]===b?'advantage':beats[b]===a?'disadvantage':''}>{beats[a]===b?'유리 +12':beats[b]===a?'불리 -4':'동일 +2'}</td>)}</tr>)}</tbody></table><p>무속성은 보너스 없음. 적의 공격에도 같은 상성이 적용됩니다.</p></>}

            {modal === 'codex' && (
              <>
                <p>창고에서 지금까지 만난 용사의 수식어와 특징을 확인할 수 있어.</p>
                {[...personalities,['거지'],['바나나']].map(([name]) => (
                  <div key={name} className="frame codex-entry">
                    <h3>{state.seen?.[name] ? name : '???'}</h3>
                    <p>{state.seen?.[name] ? traitInfo[name] : '아직 만나지 않은 성격입니다.'}</p>
                    {!!state.seen?.[name] && <small>방문 기록 {state.seen[name]}회</small>}
                  </div>
                ))}
              </>
            )}

            {modal === 'help' && <p>영업과 공략이 끝나면 밤이 됩니다. 카운터 옆 통로를 지나 상점 아래 입구로 걸어 마을로 나가세요. 공식 상회에서 상품 구매·전리품 정가 매각·이전, 밀매상 골목에서 중고품 거래가 가능합니다. 창고는 왼쪽 문입니다. 맵 출입구에는 걸어서 진입하며, 거래와 대화는 E키를 사용합니다. 마을 오른쪽의 택시로 이전 지역에 돌아갈 수 있습니다. 초보 시장 아래 출구에는 갈림길이 있습니다.</p>}{modal==='fridge'&&<><p>김치 냉장고 작동 중 · 신선한 전리품의 부패 방지 · {lootCount(state.lootItems)}개 보관</p>{!tutorial&&!endless&&night&&stats(state).fridgeVisits>=3&&<button onClick={()=>specialEnd('fridgeWorld')}>안쪽의 희미한 불빛</button>}</>}{modal==='metaFile'&&<div className='frame meta-file'><p>LAST SHOP // WORLD BOUNDARY</p><p>상인은 자신이 사는 세계의 경계를 발견했다.</p><button onClick={()=>specialEnd('meta')}>장부 밖으로</button></div>}{modal==='wedding'&&weddingPending&&<div className='wedding-scene'><div className='wedding-pair'><img src={art('hero-0-0-0')}/><span>♥</span><img src={art('demon-princess')} alt='마왕의 딸'/></div><h3>{weddingTitle(townRegion)}</h3><p>두 사람의 새로운 출발을 축하합니다.</p><button onClick={()=>{setData(attendWedding);setModal('');announce('결혼식 참석 · 축의금 '+Math.min(50,Math.max(0,state.gold))+' G · 명성 +10%p')}}>축의금 {Math.min(50,Math.max(0,state.gold))} G 내고 축하하기</button></div>}

            {modal==='forge'&&<Workshop state={state} setData={setData}/>}{modal==='forge'&&story64&&<><ToolBench state={state} setData={setData} forge/>{!w64.forge&&<p>속성 부여는 왕국 또는 사과 마을에서 모루 기술을 배운 뒤 이용할 수 있습니다.</p>}</>}{modal==='forge'&&(!story64||!!w64.forge)&&<><h3>모루 · 도트 디자인 및 속성 부여</h3><div className="forge-grid" aria-label="모루 상품 목록">{forgeSlots.map(x=><button key={x.id} className={'forge-slot '+(designItem?.id===x.id?'selected':'')} aria-pressed={designItem?.id===x.id} disabled={x.locked||!x.stock} onClick={()=>setDesignId(x.id)}><Icon item={x} designs={state.designs}/><b>{x.name}</b><small>{x.locked?'미해금':x.stock?`보유 ${x.stock}개`:'재고 없음'}</small></button>)}</div>{!designItem?<p>디자인하거나 강화할 재고가 없습니다.</p>:<><div className="forge-preview frame"><Icon item={designItem} designs={state.designs}/><b>{designItem.name}</b></div><button className="design-toggle" aria-expanded={designOpen} onClick={()=>setDesignOpen(v=>!v)}>{designOpen?"도트 디자인 닫기 ▲":"도트 디자인 열기 ▼"}</button><div hidden={!designOpen}><PixelEditor key={designItem.id} value={state.designs?.[designItem.id]} name={designItem.name} slots={designLibrary.slots} onSlotSave={(i,name,pixels)=>{if(tutorial){announce('튜토리얼에서는 핫바 저장이 불가능합니다.');return}setDesignLibrary(lib=>saveSlot(lib,i,name,pixels));announce('핫바 '+(i+1)+'번 저장 완료')}} onSlotClear={i=>{if(!tutorial)setDesignLibrary(lib=>clearSlot(lib,i))}} onSave={pixels=>commitDesign(designItem.id,pixels)}/></div><h3>속성 부여 · 대장장이 Lv. {state.smith}/{endless?8:4}</h3><p>냉기·화염·번개 중 하나만 부여하거나 교체합니다. 장비 등급은 바뀌지 않으며 저장된 디자인은 계승됩니다. 상위 등급은 해당 지역의 상인에게 구매하세요.</p>{!forgeChoices(designItem,state.day,productRegion,state.smith).length&&<p>이 상품에는 속성을 부여할 수 없습니다.</p>}<div className="forge-options">{forgeChoices(designItem,state.day,productRegion,state.smith).map(y=><div className="stock frame" key={y.id}><span>{y.name}</span><button disabled={state.gold<forgeCost(designItem,y,state.smith)} onClick={()=>forge(designItem,y)}>{forgeCost(designItem,y,state.smith)} G 제작</button></div>)}</div></>}</>}{modal==='tunnels67'&&<><h3>연결된 땅굴</h3>{connected(state).map(d=><button key={d.id} onClick={()=>openMerchant(d)}>{d.name} · {d.trade}</button>)}</>}
            {modal === 'dealer' && <><div className="dealer-summary frame"><div><h3>{merchant?merchant.name+' · '+merchant.trade:dealers[dealerIndex]?.name} · 거래소</h3><small>DAY {state.day} · 상인 {dealerCount}명</small></div><b className="gold">보유 {goldLabel} G</b></div><div className="dealer-columns" style={merchant?{gridTemplateColumns:'1fr'}:undefined}>{(!merchant||merchant.goods.length>0)&&<section className="frame dealer-market"><h3>상품 구매 · {regionGrade(marketRegion)} 장비</h3><Tabs value={tab} change={setTab}/><div className="dealer-scroll">{filtered(dealerGoods).length===0&&<p>해당 분류의 상품이 없습니다.</p>}{filtered(dealerGoods).map(x=><div className="stock frame dealer-item" key={x.id}><Icon item={x} designs={state.designs}/><div><b>{x.name}</b><small>보유 {state.items.find(v=>v.id===x.id)?.stock||0}개 · {x.price} G</small></div><button disabled={state.gold<x.price} onClick={()=>setData(s=>s.gold<x.price||s.ended?s:({...s,gold:s.gold-x.price,items:s.items.map(v=>v.id===x.id?{...v,stock:v.stock+1}:v)}))}>구매</button></div>)}</div></section>}{(!merchant||!merchant.goods.length)&&<section className="frame dealer-sell"><h3>{merchant?merchant.trade:'전리품 및 중고품'} 매각</h3><p className="frame dealer-preference">오늘의 선호 전리품: {lootNames[preference(state.day,dealerSeed)]} · 매각가 +30%</p><small>매각 1개당 평판 -2%p · 부패 전리품 개당 10 G</small><div className="dealer-scroll">{(!merchant||merchant.id==='used')&&<><h3>중고품</h3>{!state.usedItems?.length&&<p>매각할 중고품이 없습니다.</p>}{(state.usedItems||[]).filter(x=>localUsed(x,marketRegion)).map(x=><div className="stock frame dealer-item" key={x.uid}><Icon item={x}/><div><b>{x.name}</b><small>상태 {x.condition}% · {usedSellPrice(x,dealerIndex,dealerCount)} G {dealerIndex===Math.min(usedDealerIndex(x),dealerCount-1)?'★ 선호':''}</small></div><button onClick={()=>setData(s=>sellUsed(s,x.uid,dealerIndex,dealerCount))}>매각</button></div>)}</>}{(!merchant||merchant.id==='loot')&&<><h3>전리품</h3>{!state.lootItems.length&&<p>매각할 전리품이 없습니다.</p>}{groupLoot(state.lootItems).map((x,i)=><div className="stock frame dealer-item" key={i}><LootIcon id={x.id}/><div><b>{x.name} {x.id===preference(state.day,dealerSeed)?'★':''}</b><small>{x.qty}개 · 예상 평균 개당 {dealerPrice(x,state.day,dealerSeed,state.haggle)} G</small></div><div className="dealer-buttons"><button onClick={()=>sellLoot(i,1)}>1개</button><button onClick={()=>sellLoot(i,x.qty)}>전부</button></div></div>)}</>}</div></section>}</div></>}

            {modal==='tunnel'&&!atHome&&<p>내 상점이 있는 마을에서만 창고 연결 공사를 신청할 수 있습니다.</p>}{modal==='tunnel'&&atHome&&<div className='frame'><p>골목 시장 오른쪽 아래의 공사인부가 창고와 골목 시장을 잇는 지하 통로를 뚫어 준다.</p><p>누적 공사비 {Math.min(500,state.tunnelFund||0)}/500 G</p><p>100 G씩 지불해 완성할 수 있다.</p><button disabled={tunnelReady||state.gold<100} onClick={()=>setData(s=>{if((s.tunnelFund||0)>=500||s.gold<100)return s;const next=Math.min(500,(s.tunnelFund||0)+100);return {...s,gold:s.gold-100,tunnelFund:next,tunnelOpen:next>=500}})}>{tunnelReady?'공사 완료':'100 G 지불'}</button>{tunnelReady&&<p>비밀 통로가 완성되었습니다. 뒷문 배송 마당 오른쪽 아래에서 골목 시장으로 이동할 수 있어요.</p>}</div>}

            {modal === 'skill' && (
              <div className="skill-card frame">
                <p>3일마다 1SP · 정규 마왕 승리마다 2SP</p><h3>운반의 달인 Lv. {state.carryLevel||0}/{endless?10:5}</h3><p>최대 운반 {carryLimit(state)}개 · 강화 시 +2개</p><button disabled={skillPoints<1||(state.carryLevel||0)>=(endless?10:5)} onClick={()=>setData(s=>upgrade(s,"carryLevel",1,endless?10:5))}>1 SP 강화</button><h3>사장님의 눈</h3>
                <p>보유 골드 표시 오차 ±150 / 100 / 50 / 0 G</p>
                <p>현재: {'Lv. '+state.eye+'/4'} · 남은 스킬 포인트 {skillPoints}</p>
                <button disabled={state.eye>=4 || skillPoints < 3} onClick={()=>setData(s=>upgrade(s,"eye",3,4))}>3 SP 강화</button><h3>발 빠른 상인 Lv. {state.speed}/{endless?10:5}</h3><p>레벨마다 이동속도 +20%</p><button disabled={skillPoints<1||state.speed>=(endless?10:5)} onClick={()=>setData(s=>upgrade(s,"speed",1,endless?10:5))}>1 SP 강화</button><h3>대장장이 Lv. {state.smith}/{endless?8:4}</h3><p>지역에서 모루 기술을 배우면 속성 부여 가능. 레벨당 속성 부여 비용 15% 할인 . 장비 등급은 지역에 따라 결정됩니다.</p><button disabled={skillPoints<1||state.smith>=(endless?8:4)} onClick={()=>setData(s=>upgrade(s,"smith",1,endless?8:4))}>1 SP 강화</button><h3>협상의 달인 Lv. {state.haggle||0}/{endless?10:5}</h3><p>레벨마다 가격 증가 폭과 판매 허용가 상승, 매입 허용가 감소. 전리품 매각가 +4%.</p><button disabled={skillPoints<=0||(state.haggle||0)>=(endless?10:5)} onClick={()=>setData(s=>upgrade(s,"haggle",1,endless?10:5))}>1 SP로 강화</button>
              </div>
            )}

            {modal === 'battle' && battle && (
              <>
                <div className="combat-header">{!battle.done&&<button className="fx-toggle" onClick={skipCurrentBattle}>전투 스킵 ⏩</button>}<button className="fx-toggle" onClick={()=>setBattleEffects(v=>!v)}>타격 효과 {battleEffects?"ON":"OFF"}</button><button className="fx-toggle" onClick={()=>toggleSound()}>효과음 {battleSound?"ON":"OFF"}</button><span>{battle.partnerBattle?'동업 파티':battle.succession||battle.castleChallenge||battle.rival?'상점주인':battle.boss.isKingdom?'몬스터 파티':'용사 파티'}</span><b>TURN {battle.turn}</b><span>{battle.castleChallenge?(battle.castleStage===4?'마왕 · 최종 결투':`수호 기사 ${battle.castleStage}/3`):battle.boss.isKingdom?battle.boss.name:battle.boss.isBoss?'마왕':'부하 군단'}</span></div>
                <div className="combat-totals">
                  <div>전체 HP {battle.team.reduce((n,h)=>n+h.hp,0)} / {battle.team.reduce((n,h)=>n+(h.max||120),0)}<progress max={battle.team.reduce((n,h)=>n+(h.max||120),0)} value={battle.team.reduce((n,h)=>n+h.hp,0)}/></div>
                  <div>전체 HP {battle.hp} / {battle.boss.hp}<progress max={battle.boss.hp} value={battle.hp}/></div>
                </div>
                <div className={"battlefield frame combat-arena era-"+(battle.boss.region||0)+(battleEffects&&!skipBattle?" fx-enabled":" fx-disabled")}>
                  {['hero','enemy'].map(side=><div className={'combat-team '+side} key={side}>{side==='hero'&&<div className='formation-labels'><span>후열</span><span>전열</span></div>}{(side==='hero'?battle.team:battle.enemies).map((h,i)=>{const formation=side==='hero'?formationFor(battle.team)[i]:null;const loadout=side==='hero'?battleLoadout(h,state.items,state.equipment):{},demon=h.merchant&&state.demonEquipped,sprite=side==='hero'?(h.merchant?merchantSprite('side',0,state.appearance):heroSprite(h,'side',0)):art(h.sprite);const strikes=battle.events.filter(e=>!e.heal&&e.side===side&&e.from===i),hits=battle.events.filter(e=>!e.heal&&e.side!==side&&e.to===i),damage=hits.reduce((n,e)=>n+e.damage,0);return <div className={'combat-unit '+(h.hp<=0&&!hits.length?'fallen':'')} data-fighter={`${side}-${i}`} data-position={formation?.row} style={formation?{gridColumn:formation.col,gridRow:formation.slot+1}:undefined} key={i}><div key={battle.step||0} className={'combat-body '+(strikes.length?'strike ':'')+(hits.some(e=>e.damage>0)?'hit ':'')+'element-'+(side==='hero'?h.element||'none':battle.boss.element)+' gear-'+(h.gear||'none')}>{demon?<DemonArmor className="combat-demon" dir="side"/>:loadout.armor?<ArmoredSprite src={sprite} name={h.name} armor={loadout.armor} merchant={h.merchant}/>:<img src={sprite} alt={h.name}/>}{side==='enemy'&&battle.boss.region>0&&<span className={'enemy-tech tech-'+battle.boss.region} aria-hidden='true'/>}{!demon&&loadout.shield&&<span className="battle-shield"><BattleModel item={loadout.shield} designs={state.designs} shield/></span>}{!demon&&loadout.held&&<span className="battle-held">{['icon-sword','icon-staff','icon-book','icon-shuriken','icon-talisman','icon-mace'].includes(loadout.held.icon)?<BattleModel item={loadout.held} designs={state.designs}/>:<Icon item={loadout.held} designs={state.designs}/>}</span>}{strikes.length>0&&<><span className={'weapon-impact '+(h.gear||'impact-fist')}/>{(side==='hero'?h.element:battle.boss.element)&&<span className={'element-impact fx-'+(side==='hero'?h.element:battle.boss.element)}/>}</>}{battle.events.filter(e=>e.heal&&e.side===side&&e.to===i).map((e,j)=><strong key={j} className="damage-pop" style={{color:'#92ffa3'}}>+{e.heal}</strong>)}
 {strikes.length>0&&<i className={'action-trail '+(side==='enemy'?'enemy':h.job==='궁수'?'arrow':['학자','마법사','마검사'].includes(h.job)?'orb':'slash')} aria-hidden="true"/>}
 {damage>0&&<strong className="damage-pop">-{damage}</strong>}</div><small>{h.name}{side==='hero'&&h.job?` · ${h.job}`:''}</small></div>})}</div>)}
                  <div className="combat-vs">VS</div>{!battle.step&&battle.boss.isBoss&&<div className="boss-intro"><small>{battle.boss.era||eras[state.region].name}</small><h2>{battle.boss.name}</h2><b>{battle.boss.title}</b></div>}
                </div>
                <div className="battlelog frame">
                  {battle.succession&&battle.done==='win'&&battle.events.some(e=>e.side==='hero'&&e.damage>=battle.boss.hp)&&<p className="demon-power-line">짱 강해졌다!</p>}
                  {battle.log.map((x, i) => <p key={i}>{x}</p>)}
                </div>
                {battle.done && <button disabled={!battleReady} onClick={settleBattle}>{battle.rival?'결과 보기':battle.partnerBattle?(battle.done==='loss'?'공동 공략 종료':battle.castleStage===4?'마왕의 딸 만나기':'다음 전투'):battle.castleChallenge?(battle.done==='loss'?'갈림길에서 부활':battle.castleStage===4?'승리 엔딩 보기':battle.castleStage===3?'마왕과 결투하기':'다음 수호 기사 전투'):battle.succession?(battle.done==='win'?'왕좌 계승하기':'제단으로 돌아가기'):battle.done === 'win' ? '공략 결과 보기' : '패배 정산하기'}</button>}
              </>
            )}

            {modal === 'loot' && lootOffer && (
              <div className="trade loot-trade">
                <div className="portrait frame">
                  <img src={heroSprite({ i: lootOffer.ownerIndex ?? 0 }, 'front', 0)} alt="용사" />
                  <p>{lootOffer.owner}</p>
                  <p>공략 보상은 이미 지급되었습니다. 매입하면 골드가 차감됩니다.</p>
                </div>
                <div className="center frame">
                  <LootIcon id={lootOffer.id} />
                  <h3>{lootOffer.name}</h3>
                  <p>{lootOffer.desc}</p>
                  <p>개당 시장 예상가 {lootOffer.market} G · 보유 수량 {lootOffer.quantity}개</p>
                  <div className="frame loot-warning">{!state.lootIntroSeen?'첫 전리품 매입 안내: ':''}{state.fridge?'김치 냉장고 가동 중 · 신선한 전리품은 부패하지 않습니다.':'전리품은 매입 후 3일이 지나면 개별적으로 30% 확률로 썩으며 이후 하루마다 5%p 증가합니다. 썩은 전리품은 10 G에만 팔 수 있습니다.'}</div>
                  <div className="trade-actions"><button disabled={lootQty<=1} onClick={()=>setLootQty(q=>Math.max(1,q-1))}>−</button><strong>{lootQty} / {lootOffer.quantity}개</strong><button disabled={lootQty>=lootOffer.quantity} onClick={()=>setLootQty(q=>Math.min(lootOffer.quantity,q+1))}>+</button></div>
                  <button onClick={()=>setLootQty(purchaseQuantity(lootOffer,state.gold,lootPrice))}>가능한 만큼 매입 수량 선택</button><p>총 매입가 {lootPrice*lootQty} G · 보유 {goldLabel} G</p>
                  <div className="frame haggle"><strong>개당 {lootPrice} G</strong><div>인내심 {lootPatience}%</div><progress max="100" value={lootPatience}/><button onClick={lowerLoot}>매입가 감소 -{stepFor(lootOffer.market,state.haggle)} G</button></div>
                  <div className="trade-actions">
                    <button disabled={state.gold<lootPrice*lootQty} onClick={confirmLootBuy}>매입하기</button>
                    <button onClick={declineLootBuy}>거절하기</button>
                  </div>
                </div>
                <div className="portrait frame">
                  <p>적정가</p>
                  <p>{state.eye ? `최저 허용가 ${lootLimit(lootOffer,lootPatience,state.haggle)} G` : "??? G"}</p>
                  <p>너무 싸게 부르면 거래가 결렬됩니다.</p>
                </div>
              </div>
            )}

            {modal==='oldWoman'&&oldWomanAvailable&&<div className="frame"><img style={{height:96,imageRendering:'pixelated'}} src={art('old-woman')} alt="노파"/>{state.secretRoute==='new'?<><p>왜 마왕은 죽어도 죽어도 계속 생길까?</p><button onClick={()=>{setData(reportOldWoman);setModal('');announce('신고해서 포상금을 받았다. +350 G')}}>넌 누구야? 경비대에 신고할 거야!</button><button onClick={()=>{setData(s=>canMeetOldWoman(s)&&s.secretRoute==='new'?({...s,secretRoute:'hungry'}):s)}}>궁금했어!</button></>:<><p>{!(state.pizzaGiven>0)&&state.day-(state.oldTalkDay??state.day)>=2?'배가 고파...':!(state.pizzaGiven>0)&&state.day-(state.oldTalkDay??state.day)>=1?'아직 피자를 기다리고 있단다.':'지금은 배가 고파서 말을 못하겠어. 피자 10조각을 가져다 주렴.'}</p>{state.day<19&&<button disabled={requestPizza(state)===state} onClick={()=>setData(s=>requestPizza(s))}>의뢰 전용 피자 주문 35 G · 보유 {state.questPizza||0}개</button>}<p>기부 {state.pizzaGiven||0}/10 · 보유 {state.items.filter(x=>x.icon==='icon-pizza').reduce((n,x)=>n+x.stock,0)}개</p><button disabled={state.secretRoute==='open'||!state.questPizza&&!state.items.some(x=>x.icon==='icon-pizza'&&x.stock>0)} onClick={()=>setData(donatePizza)}>피자 1조각 기부</button>{state.secretRoute==='open'?<><p>고맙구나. 내 상점을 보여 주마.</p><button onClick={()=>setModal('secretPath')}>노파 상점 열기</button></>:<div className='report-right'><button onClick={()=>{setData(reportOldWoman);setModal('');announce('신고해서 포상금을 받았다. +350 G')}}>신고하기</button></div>}</>}</div>}
            {modal==='secretPath'&&oldWomanAvailable&&state.secretRoute==='open'&&<div className="frame secret-shop"><img src={art('old-woman')} alt="노파"/><p>고맙구나. 마왕성의 전리품을 모아 제단에 바치면 왕좌에 도전할 수 있단다.</p><div className="stock frame"><img className="fridge-art" src={art('fridge')} alt="김치 냉장고"/><div><h3>마왕 전리품 전용 김치 냉장고</h3><p>한 번 구매하면 모든 신선한 전리품의 부패를 영구적으로 막아 준다. 이미 썩은 물건은 복구되지 않는다.</p></div><button disabled={state.fridge||state.gold<FRIDGE_COST} onClick={()=>{setData(buyFridge);announce('김치 냉장고 설치 완료');setNote('혼잣말: 그러고 보니… 이 냉장고는 어디서 배송 온 거지?')}}>{state.fridge?'설치 완료':FRIDGE_COST+' G 구매'}</button></div><button onClick={()=>{setData(s=>({...s,demonRecipeKnown:true}));setModal('altar')}}>포탈 옆 마왕의 제단 · 6종 각 40개</button></div>}
            {modal==='altar'&&canUseAltar(state)&&<div className="altar-panel"><div className="altar-top"><div className="frame armor-preview"><h3>{state.demonEquipped?'마왕의 장비 착용 완료':'마왕의 장비'}</h3><DemonArmor count={(state.altarSlots||[]).length} className="altar-avatar"/><b>{(state.altarSlots||[]).length}/6 부위 완성</b><small>{state.demonEquipped?'왕좌 계승전 준비 완료':(state.altarSlots||[]).length===6?'모든 부위가 모였습니다. 입기를 선택하세요.':'다음 장비: 마왕의 '+armorParts[(state.altarSlots||[]).length]}</small></div><div className="frame"><p>서로 다른 전리품 6종을 봉헌하면 마왕의 장비가 차례대로 나타납니다.</p><div className="altar-slots">{armorParts.map((part,i)=>{const slot=state.altarSlots?.[i];return <div className={'frame altar-slot '+(slot?'part-complete':'')} key={part}><b>마왕의 {part}</b>{slot?<><LootIcon id={slot.id}/><small>{lootNames[slot.id]} {slot.qty}개</small><small>완성</small></>:<><small>{i===0?10:30}개 필요</small><small>미완성</small></>}</div>})}</div><p>봉헌 완료 {(state.altarSlots||[]).reduce((n,x)=>n+x.qty,0)}/160개</p></div></div>{(state.altarSlots||[]).length<ALTAR_SLOTS?<><h3>다음 부위 · 마왕의 {armorParts[(state.altarSlots||[]).length]}</h3><div className="altar-offerings">{Object.entries(lootNames).map(([id,name])=>{const used=(state.altarSlots||[]).some(x=>x.id===id),qty=altarRequired(state.altarSlots||[]),count=altarCount(state.lootItems,id);return <div className="stock frame" key={id}><LootIcon id={id}/><div><b>{name}</b><small>보유 {count}개</small></div><button disabled={used||count<qty} onClick={()=>{setData(s=>depositAltar(s,id));announce('마왕의 '+armorParts[(state.altarSlots||[]).length]+' 완성')}}>{used?'봉헌 완료':qty+'개 봉헌'}</button></div>})}</div></>:!state.demonEquipped?<div className="frame altar-awaken"><h3>마왕의 장비가 모두 완성되었다.</h3><p>장비를 입으면 현재 세대의 마왕에게 도전할 수 있습니다.</p><button onClick={()=>{setData(equipDemon);announce('마왕의 장비 착용 완료')}}>입기 · 마왕의 힘 각성</button></div>:<div className="frame altar-awaken"><h3>제{state.challengeGeneration||boss.g}대 마왕에게 도전</h3><p>승리하면 제{(state.challengeGeneration||boss.g)+1}대 마왕으로 등극합니다.</p><button disabled={hasVisitors||!!state.pendingOffers?.length} onClick={beginSuccession}>왕좌 계승전 시작</button>{hasVisitors&&<small>상점 손님 응대를 마친 후 도전하세요.</small>}</div>}<button onClick={()=>setModal('secretPath')}>노파 상점으로</button></div>}

            {modal==='ending'&&endless&&state.bankrupt&&<><h2>무한 모드 · 영업 종료</h2><p>자리세를 감당하지 못해 이번 도전이 종료되었습니다. 엔딩 아카이브에는 등록되지 않습니다.</p><p>공략 완료 {state.wins+state.losses}일 · 승리 {state.wins}회 · 판매 {state.soldCount}개</p><button onClick={()=>setModal('records')}>최고 기록 보기</button><button onClick={leaveGame}>메뉴로</button></>}
            {modal === 'ending' && (!endless||!state.bankrupt) && (
              <>
                {endingVisit?.id!==eid?null:repeatedEnding&&!state.endingQueue?.length&&!replayRepeated&&endingSeen!==eid?<div className='frame repeat-ending'><h3>이미 발견한 엔딩</h3><p>{endEntry[1]}</p>{mayContinueEnding(state,eid,true)?<><p>이번 회차의 영업을 이어갈 수 있습니다.</p><button onClick={resumeRepeatedEnding}>엔딩 건너뛰고 계속 영업</button></>:<p>이번 회차는 종료되었습니다.</p>}<button onClick={()=>setReplayRepeated(true)}>엔딩 다시 보기</button><button onClick={()=>setModal('archive')}>아카이브</button><button onClick={leaveGame}>메뉴로</button></div>:endingSeen!==eid?<EndingCinema auto={endingAuto} sound={battleSound} key={eid} id={eid} snapshot={state} onDone={()=>setEndingSeen(eid)}/>:<><EndingPhoto id={eid} snapshot={state}/><h2>{eid==='greatDemon'?'SECRET END — 새로운 대마왕':state.demonEnding?'SECRET END — 제'+(state.demonGeneration||boss.g+1)+'대 마왕':endEntry[1]}</h2>
                <p>{endEntry[3]}</p>{eid==='lastCustomer'&&<div className='ending-statue frame'><img src={merchantSprite('front',0,state.appearance)} alt='황금 동상'/><b>{state.playerName} · {state.shopName}</b><small>마을 광장에 동상이 세워졌다.</small></div>}{eid==='bananaFree'&&<div className="banana-new-shop frame"><img src={art('hero-11-0-0')} alt="바나나"/><b>{state.shopName} · 바나나 마을점</b><small>바나나 기사단과 마을 주민들이 새 단골이 되었다.</small></div>}<button onClick={()=>setModal('archive')}>엔딩 아카이브 보기</button>
                <p>승리 {state.wins}회 · 실패 {state.losses}회 · 골드 {goldLabel} G · 평판 {ratingPercent}%</p>
                {state.endingQueue?.length>0?<button onClick={()=>{setData(s=>({...s,endingId:s.endingQueue[0],endingQueue:s.endingQueue.slice(1)}));setEndingSeen(null);setReplayRepeated(true)}}>다음 엔딩</button>:null}{mayContinueEnding(state,eid,repeatedEnding)&&<button onClick={resumeRepeatedEnding}>계속 영업</button>}<button onClick={leaveGame}>메뉴로</button></>}
              </>
            )}
          </section>
        </div>
      )}

      {unlockNotice&&!dawn&&!rescuing&&screen==='shop'&&<div className='unlock-toast frame' role='status'><h2>새로운 상품 해금!</h2><small>DAY {state.day}</small><div>{unlockNotice.map(x=><span key={x.id}><Icon item={x}/>{x.name}</span>)}</div></div>}
      {achievementToast.length>0&&!dawn&&!rescuing&&!unlockNotice&&<AchievementCelebration key={achievementToast[0]} id={achievementToast[0]} title={ACHIEVEMENTS.find(a=>a[0]===achievementToast[0])?.[1]}/>}{toast&&!rescuing&&<div key={toast.id} className='event-toast frame' role='status'>{toast.message}</div>}
    </main>
  )
}
