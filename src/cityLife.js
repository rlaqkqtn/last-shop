// Shared visual footprints and dialogue points for the electronic city and upgraded towns.
const building=(x,y,w,h,name,sub)=>({x,y,w,h,name,sub});
const npc=(x,y,name,sprite,line)=>({x,y,name,sprite,line});
const city={buildings:[building(140,45,118,80,'전자제품 상점','전화기 · 컴퓨터'),building(352,45,120,80,'도시 우체국','배달 준비 중'),building(80,180,92,63,'수리점','고장 난 물건'),building(400,180,92,63,'카페','영업 중')],people:[npc(140,151,'전자제품 상인','hero-4-0-0','전화기와 컴퓨터를 팝니다. 전자제품 상점에서 확인하세요.'),npc(352,151,'우체국 직원','hero-5-0-0','배송은 다음 날 아침에 도착합니다. 상자를 잊지 말고 찾아가세요.'),npc(148,235,'수리공','hero-6-0-0','검은 모루에서, 컴퓨터는 여기서. 분야가 다르죠.'),npc(330,244,'카페 손님','hero-9-0-0','여기 커피값이 물약값보다 비싸더라고요.'),npc(240,175,'도시 주민','hero-3-0-0','저쪽 세계에서는 아직도 편지를 비둘기로 보낸다던데요?')]};
const themes=[null,
 {b:['용기사 여관','상업 거리 공방'],n:['여관 주인','공방 장인','여행 상인','견습 기사'],l:['용기사도 잠은 자야죠.','요즘 용기사 장비가 인기입니다.','이 동네에는 장사할 곳이 많아요.','새 장비를 사려면 돈부터 모아야죠.']},
 {b:['성광 도서관','왕국 무역소'],n:['사서','무역 담당자','마법 연구원','순찰 기사'],l:['마법서를 읽다가 밤을 새웠어요.','성광 장비의 공급은 순조롭습니다.','마법과 기계가 같이 돌아가는 시대라니.','광장에서는 뛰어다녀도 괜찮습니다.']},
 {b:['왕실 연회장','왕립 연구소'],n:['왕실 집사','연구원','귀족 상인','왕실 기사'],l:['연회에는 아직 초대장이 필요합니다.','마왕성 기술력이 무섭게 발전하네요.','왕가 장비도 결국 품질이 중요하죠.','왕실 경비는 밤에도 근무합니다.']}
];
const upgraded=themes.map(t=>t?{buildings:[building(105,190,116,66,t.b[0],'지역 시설'),building(541,190,104,66,t.b[1],'지역 시설')],people:[npc(185,236,t.n[0],'hero-9-0-0',t.l[0]),npc(485,300,t.n[1],'hero-5-0-0',t.l[1]),npc(224,388,t.n[2],'hero-8-0-0',t.l[2]),npc(570,276,t.n[3],'hero-1-0-0',t.l[3])]}:null);
upgraded[1].people.push(npc(320,295,'컴퓨터 애호가','hero-6-0-0','아이템들은 0과 1로 이루어져 있지. 예를 들어 검은 1, 방패는 0처럼 말이야.'));
const empty={buildings:[],people:[]};
export const cityLife=(room,region=0)=>room==='city'?city:room==='town'?upgraded[region]||empty:empty;
export const cityBlocked=(room,region,x,y)=>cityLife(room,region).buildings.some(b=>x>=b.x-b.w/2-4&&x<=b.x+b.w/2+4&&y>=b.y-16&&y<=b.y+b.h+4);
export function citySpeaker(room,region,p){return cityLife(room,region).people.map(n=>({n,d:Math.hypot(p.x-n.x,p.y-n.y)})).filter(v=>v.d<=32).sort((a,b)=>a.d-b.d)[0]?.n||null}
