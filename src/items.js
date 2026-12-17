export const itemsData = [
  { id: 1, name: '냉기의 검', type: 'equipment', icon: 'icon-sword', price: 240, cost: 160, stock: 1, atk: 42, tier: 1, element:'ice', baseId:3, desc: '빙결 속성의 검. 제1대 마왕의 약점을 찌른다.' },
  { id: 2, name: '강철 갑옷', type: 'equipment', icon: 'icon-armor', price: 210, cost: 145, stock: 0, def: 9, tier: 1, desc: '안정적인 방어력을 제공한다.' },
  { id: 3, name: '철검', type: 'equipment', icon: 'icon-sword', price: 125, cost: 82, stock: 1, atk: 34, tier: 1, desc: '초반 용사들에게 무난한 기본 무기.' },
  { id: 4, name: '수호 방패', type: 'equipment', icon: 'icon-shield', price: 98, cost: 62, stock: 1, def: 9, tier: 1, desc: '생존력을 높여주는 기본 방패.' },
  { id: 5, name: '회복 물약', type: 'potion', icon: 'icon-potion-red', price: 68, cost: 38, stock: 0, atk: 27, tier: 1, desc: '위급할 때 체력을 회복한다.' },
  { id: 6, name: '마나 물약', type: 'potion', icon: 'icon-potion-blue', price: 82, cost: 48, stock: 0, atk: 27, tier: 1, desc: '마법형 용사가 선호하는 물약.' },
  { id: 7, name: '마법 지팡이', type: 'equipment', icon: 'icon-staff', price: 170, cost: 114, stock: 0, atk: 38, tier: 1, desc: '초보 마도사를 위한 나무 지팡이.' },
  { id: 8, name: '마법 책', type: 'equipment', icon: 'icon-book', price: 188, cost: 128, stock: 0, atk: 40, tier: 1, desc: '기초 마법이 적힌 책. 원거리형 용사에게 인기다.' },
  { id: 9, name: '수리검', type: 'equipment', icon: 'icon-shuriken', price: 265, cost: 188, stock: 0, atk: 50, tier: 2, desc: '빠르게 날아가 적을 벤다.' },
  { id: 10, name: '부적', type: 'equipment', icon: 'icon-talisman', price: 248, cost: 172, stock: 0, atk: 48, tier: 2, desc: '보호와 저주를 동시에 다루는 이상한 부적.' },
  { id: 11, name: '철퇴', type: 'equipment', icon: 'icon-mace', price: 295, cost: 205, stock: 0, atk: 54, tier: 2, desc: '묵직한 한방을 노리는 둔기.' },
  { id: 12, name: '매직 패스', type: 'equipment', icon: 'icon-ticket', price: 330, cost: 220, stock: 0, atk: 0, tier: 3, desc: '마왕성 입구로 향하는 비밀의 길. 전투용 무기는 아니다.' },
  { id: 13, name: '피자', type: 'equipment', icon: 'icon-pizza', price: 65, cost: 35, stock: 0, atk: 30, tier: 3, desc: '전투 전에 먹으면 힘이 나는 뜨거운 피자.' },
  { id: 15, name:'전선 장검',type:'equipment',icon:'icon-warblade',price:375,cost:260,stock:0,atk:58,tier:3,desc:'전쟁 준비용 장검. 최전선에 보급한다.' },
  { id: 16, name:'전선 대방패',type:'equipment',icon:'icon-ward',price:340,cost:230,stock:0,def:16,tier:3,desc:'마왕의 강타를 막는 대형 방패.' },
  { id: 14, name: '바나나', type: 'equipment', icon: 'icon-banana', price: 52, cost: 30, stock: 0, atk: 18, tier: 1, desc: '기묘하게도 어떤 손님은 이것만을 원한다.' },
]

export const rentFor = day => 150+100*Math.floor((Math.max(1,day)-1)/3)

const weaponTiers = Array.from({length:5}, (_,i)=>i+2).flatMap(t=>[
  {id:100+t*2,name:['','','은빛 검','룬의 검','용기사의 검','성광의 검','왕가의 검'][t],type:'equipment',icon:'icon-sword',price:240+100*(t-1),cost:160+55*(t-1),stock:0,tier:t,atk:42+12*(t-1),desc:'상위 세대 공략용 강화 무기.'},
  {id:101+t*2,name:['','','은빛 갑옷','룬 갑옷','용기사의 갑옷','성광의 갑옷','왕가의 갑옷'][t],type:'equipment',icon:'icon-armor',price:190+85*(t-1),cost:130+45*(t-1),stock:0,tier:t,def:9+4*(t-1),atk:27+5*(t-1),desc:'상위 세대 공략용 강화 방어구.'}
])

const scaledExtras = [
  ['전선 장검','icon-warblade',15,100,50],
  ['전선 대방패','icon-ward',16,90,27],
  ['지팡이','icon-staff',7,85,48],
  ['마법서','icon-book',8,95,50],
  ['수리검','icon-shuriken',9,90,52],
  ['부적','icon-talisman',10,88,50],
  ['철퇴','icon-mace',11,110,56],
  ['피자','icon-pizza',13,28,34],
  ['바나나','icon-banana',14,40,22],
].flatMap(([label,icon,baseId,addPrice,atkBase])=>Array.from({length:5},(_,idx)=>{
  const tier=idx+2
  return {id:3000+baseId*10+tier,name:['','',`은빛 ${label}`,`룬 ${label}`,`용기사의 ${label}`,`성광의 ${label}`,`왕가의 ${label}`][tier],type:'equipment',icon,price:(itemsData.find(x=>x.id===baseId)?.price||100)+addPrice*(tier-1),cost:(itemsData.find(x=>x.id===baseId)?.cost||70)+Math.round(addPrice*.55)*(tier-1),stock:0,tier,atk:atkBase+8*(tier-1),desc:`${label} 계열의 상위 장비.`}
}))

export const catalog = [...itemsData, ...weaponTiers, ...scaledExtras]

for(const x of catalog)if(x.icon==='icon-ward'&&x.id!==16)x.def=16+3*(x.tier-3)
const baseWeapons=catalog.filter(x=>x.icon==='icon-sword'&&x.id!==1)
for(const x of baseWeapons)for(const [i,e,n] of [[1,'fire','화염'],[2,'lightning','번개']])catalog.push({...x,id:10000+x.id*10+i,baseId:x.id,element:e,name:n+' '+x.name,stock:0,price:x.price+70,cost:x.cost+40,atk:(x.atk||34)+8,desc:n+' 속성 강화 무기'})

for(let t=2;t<=6;t++)for(const [j,base] of [[0,itemsData[3]],[1,itemsData[4]],[2,itemsData[5]]])catalog.push({...base,id:200+t*10+j,tier:t,name:['','','은빛','룬','용기사의','성광의','왕가의'][t]+' '+base.name,stock:0,price:base.price+55*(t-1),cost:base.cost+30*(t-1),...(j===0?{def:9+4*(t-1)}:{atk:27+4*(t-1)}),desc:base.desc})

// Stable families keep existing save IDs and allow any grade/element combination.
const familyFor=x=>x.icon==='icon-sword'?3:x.icon==='icon-armor'?2:x.icon==='icon-shield'?4:itemsData.find(v=>v.icon===x.icon)?.id||x.id
for(const x of catalog)x.family=familyFor(x)
for(const x of [...catalog].filter(x=>!x.element&&x.type==='equipment'&&!['icon-ticket','icon-pizza','icon-banana'].includes(x.icon))){
 for(const [index,element,label] of [[1,'ice','냉기'],[2,'fire','화염'],[3,'lightning','번개']]){
  if(catalog.some(y=>y.element===element&&y.baseId===x.id))continue;
  catalog.push({...x,id:100000+x.id*10+index,baseId:x.id,element,name:label+'의 '+x.name,stock:0,price:x.price+45,cost:x.cost+20,atk:(x.atk||27)+8,desc:label+' 속성 강화 장비'})
 }
}
