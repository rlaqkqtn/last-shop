// Short story beats; final archive still uses the original ending ID and snapshot.
const beat=(theme,caption,line,actors,prop='')=>({theme,caption,line,actors,prop});
export const BANANA_SCENES=[
 beat('castle','왕좌 앞','바나나 군주: 음... 그런가.',['merchant','banana','banana'],'crown'),
 beat('shop','한편, 상점 앞','바나나 철거단: 바나나!',['banana','banana'],'carry'),
 beat('shop','잠시 후','바나나 철거단의 마법 상자가 반짝인다.',['banana','banana'],'countdown'),
 beat('shop','펑!','상점이 연기에 가려졌다. 두 바나나는 새까만 도트가 되었다.',['banana','banana'],'puff'),
 beat('castle','보고하러 달려오는 두 바나나','바나나 병사들: 폭파했습니다!',['banana','banana'],'report'),
 beat('castle','정적','바나나 군주: 하아... 음... 여기서 장사하게.',['merchant','banana','banana'],'sigh'),
 beat('banana','새로운 영업','손님: 바나나. 상인: ...어서 오세요.',['merchant','banana','banana'],'open')];
const b=(theme,caption,line,actors=['merchant'],prop='')=>beat(theme,caption,line,actors,prop);
export const ENDING_SCENES={
 greatDemon:[b('castle','묘지에서의 약속','대마왕의 영혼이 방법을 알려 주었다.',['merchant'],'spark'),b('road','노파의 도움','상인은 오래된 계승의 방법을 따랐다.',['merchant'],'paper'),b('castle','새로운 대마왕','새로운 시대가 시작된다.',['merchant'],'crown')],
 warKingdom:[b('road','대전쟁','각 마을에서 전투의 결과가 전해진다.',['merchant'],'paper'),b('castle','왕국의 승리','마왕성에 마지막 소식이 도착했다.',['merchant'],'fade'),b('shop','마지막 상점','상인은 30일의 장부를 펼쳤다.',['merchant'],'paper')],
 warDemon:[b('road','대전쟁','각 마을에서 전투의 결과가 전해진다.',['merchant'],'paper'),b('castle','마왕 세력의 승리','왕국의 궁전에서 마지막 소식이 도착했다.',['merchant'],'fade'),b('shop','마지막 상점','상인은 30일의 장부를 펼쳤다.',['merchant'],'paper')],
 debugCheat:[b('shop','주문 실행','SYSTEM: 배송 요청을 처리합니다.',['merchant'],'paper'),b('shop','시스템 경고','관리자: 이 주문은 어디서 왔죠?',['merchant','hero'],'glitch'),b('empty','게임 핵 사용자','관리자: 이번 영업은 여기까지입니다.',['merchant'],'close')],
 bananaFree:BANANA_SCENES,
 bananaLost:[b('castle','왕좌 앞','바나나 군주: 바나나 빔!',['merchant','banana'],'beam'),b('castle','잠깐의 정적','상인의 모습이 노랗게 변한다.',['banana','banana'],'spark'),b('banana','신규 주민 등록','직업: 바나나.',['banana','banana'],'open')],
 good:[b('shop','마지막 영업일','용사들이 상점으로 찾아왔다.',['hero','merchant'],'enter'),b('shop','축하합니다','왕국에서 감사장을 전달했다.',['merchant','hero'],'award'),b('shop','전설의 상점','오늘도 손님이 줄을 선다.',['merchant','hero','banana'],'open')],
 bad:[b('shop','마지막 날','하루의 장부를 정리한다.'),b('shop','영업 종료','간판을 뒤집는다.',['merchant'],'close'),b('empty','새로운 시작','다음에는 더 잘해 보자.',['merchant'],'leave')],
 bankrupt:[b('shop','잔액 부족','장부: 0 G.',['merchant'],'paper'),b('shop','폐업 세일','현수막을 내건다.',['merchant'],'close'),b('shop','갑자기 인기 폭발','손님: 할인이라고요?',['hero','hero','banana'],'enter')],
 demon:[b('castle','왕좌 앞','왕좌가 비었다.',['merchant'],'spark'),b('castle','새로운 마왕','왕관이 내려온다.',['merchant'],'crown'),b('castle','첫 번째 업무','부하: 결재 부탁드립니다.',['merchant','hero'],'paper')],
 lineage:[b('castle','오래된 왕좌','왕가의 이야기가 끝난다.',['merchant'],'fade'),b('castle','고요','왕좌의 빛이 꺼진다.',[],'fade'),b('empty','돌아오는 길','상인은 빈 길을 지나 돌아간다.',['merchant'],'leave')],
 castle:[b('castle','최종 공략','마왕의 왕좌 앞에 상인이 도착한다.',['merchant','boss'],'enter'),b('castle','공략 완료','마왕: 상인이 왜 이렇게 강하지?',['merchant','boss'],'spark'),b('shop','일상으로','내일도 영업합니다.',['merchant'],'open')],
 tutorial:[b('shop','첫 거래','상품 하나를 건넨다.',['merchant','hero'],'enter'),b('shop','연습 완료','장부에 첫 수익을 적는다.',['merchant'],'paper'),b('shop','새로운 시작','이제 진짜 영업이다.',['merchant'],'open')],
 travel:[b('shop','휴가 준비','여행표를 샀다.',['merchant'],'paper'),b('travel','출발','공항을 지나 비행기에 탑승한다.',['merchant'],'enter'),b('travel','옆자리','바나나: 바나나.',['merchant','banana'],'spark')],
 capital:[b('castle','매입 제안','상인: 계약서입니다.',['merchant','boss'],'paper'),b('castle','새로운 집주인','마왕성 인수 완료.',['merchant','boss'],'award'),b('castle','다음 달 관리비','상인: 이게 다 얼마야?',['merchant'],'paper')],
 bossClient:[b('shop','늦은 손님','낯선 손님이 들어왔다.',['merchant','boss'],'enter'),b('castle','다음 날','어제 팔았던 장비가 보인다.',['boss'],'spark'),b('shop','전속 계약','마왕: 영수증도 주세요.',['merchant','boss'],'paper')],
 taxiWorld:[b('road','택시 탑승','택시 기사: 목적지는 비밀입니다.',['taxi','merchant'],'enter'),b('portal','미터기 너머','길이 반짝이며 바뀐다.',['taxi'],'spark'),b('road','새로운 목적지','미터기는 아직도 올라간다.',['taxi','merchant'],'leave')],
 emptyShop:[b('shop','고요한 저녁','오늘도 손님이 없다.',['merchant'],'fade'),b('shop','마지막 방문객','낯선 손님이 문을 두드린다.',['merchant','hero'],'enter'),b('portal','다른 영업시간','문 너머로 향한다.',['merchant','hero'],'spark')],
 bossHire:[b('castle','채용 제안','상인: 취직할 생각 있습니까?',['merchant','boss'],'paper'),b('shop','신입 사원','마왕이 상품을 정리한다.',['merchant','boss'],'enter'),b('shop','첫 손님','마왕: ...영수증 필요하십니까?',['boss','hero'],'open')],
 meta:[b('computer','오래된 파일','화면에 낯선 문자가 나타난다.',['merchant'],'spark'),b('computer','LAST SHOP.EXE','도트 세계가 흔들린다.',['merchant'],'glitch'),b('computer','화면 밖','상인이 이쪽을 바라본다.',['merchant'],'glitch')],
 lastCustomer:[b('shop','마지막 손님','용사들이 감사 인사를 전한다.',['merchant','hero','hero'],'enter'),b('statue','제막식','왕국이 황금 동상을 공개한다.',['gold','hero'],'award'),b('statue','기념사진','바나나도 줄을 서서 사진을 찍는다.',['gold','hero','banana'],'camera')],
 fridgeWorld:[b('market','냉장고 앞','낯선 냉기가 새어 나온다.',['merchant','fridge'],'spark'),b('portal','문을 열었다','어딘가로 이어지는 빛.',['merchant'],'enter'),b('market','편의점 개업','냉장고가 이렇게 넓을 줄이야.',['merchant','fridge'],'open')],
 worldEdge:[b('road','지도 밖','표지판 너머로 걸어간다.',['merchant'],'leave'),b('empty','낯익은 건물','어딘가 본 것 같은 간판이 있다.',['merchant'],'enter'),b('empty','잠긴 문','상인은 조용히 간판을 바라본다.',['merchant'],'fade')],
 trueShop:[b('portal','마지막 장부','모든 이야기의 페이지가 모인다.',['merchant'],'paper'),b('portal','이어지는 세계','문들이 하나로 연결된다.',['merchant','hero','banana'],'spark'),b('shop','마지막 상점','모든 세계에서 영업을 시작한다.',['merchant','hero','banana'],'open')],
 unrequited:[b('castle','선택','용사와 마왕의 딸이 함께 떠난다.',['hero','princess'],'leave'),b('road','돌아가는 길','상인은 혼자 돌아간다.',['merchant'],'leave'),b('empty','오늘의 장부','한 줄을 비워 둔다.',['merchant'],'paper')],
 emptyKingdom:[b('castle','이야기의 끝','왕국에 고요가 찾아왔다.',[],'fade'),b('empty','빈 마을','문이 닫혀 있고 아무도 찾아오지 않는다.',[],'fade'),b('empty','혼자 남은 상인','더 이상 영업할 손님이 없다.',['merchant'],'close')],
 happyFamily:[b('castle','새로운 인연','두 사람은 함께 살아가기로 했다.',['merchant','princess'],'spark'),b('shop','함께하는 일상','상점의 불빛이 따뜻하게 빛난다.',['merchant','princess'],'open'),b('shop','시간이 흐른 뒤','가족 모두가 사진 앞에 모였다.',['merchant','child','princess'],'camera')],
 guarded:[b('castle','정문','경비 시스템이 방문객을 확인한다.',['merchant'],'spark'),b('castle','출입 거부','경비: 장비 확인 실패.',['merchant','boss'],'fade'),b('empty','도전 종료','다음에는 장비를 챙겨 오자.',['merchant'],'leave')],
 bananaLast:[b('castle','왕좌 앞','상인이 노란 물건을 내민다.',['merchant','boss'],'spark'),b('castle','마지막 한마디','바나나.',['merchant','banana'],'fade'),b('castle','고요','왕좌의 이야기가 끝났다.',['merchant'],'paper')],
 robotCEO:[b('shop','공식 계약','로봇 관리인이 계약서를 건넨다.',['merchant','robot'],'paper'),b('shop','문의 접수','전원을 껐다 켜 보셨습니까?',['merchant','robot','robot'],'enter'),b('shop','문의 1,024통','오늘도 고객 센터는 바쁘다.',['merchant','robot','robot'],'paper')],
 mirrorShop:[b('portal','거울의 시험','거울 속 상인이 밖으로 나온다.',['merchant','merchant'],'spark'),b('shop','두 명의 상인','누가 진짜인지 모르겠다.',['merchant','merchant'],'enter'),b('shop','휴가 정산','휴가비가 두 번 적혀 있다.',['merchant','merchant'],'paper')]
};
