# LAST SHOP 웹 v0.64 — 세계관 확장 1차 구현

기반: 제공된 `last-shop-v063.zip`. React/Vite 웹 프로젝트이며 Godot 프로젝트는 변경하지 않음.

## 실행 (Windows PowerShell)

```powershell
npm.cmd install
npm.cmd run dev
```

빌드: `npm.cmd run build` / 모듈 검사: `node --test tests/*.test.mjs`.
기존 프로젝트와 별도 폴더에서 먼저 테스트하세요. 기존 `.git`과 `node_modules`는 ZIP에 포함하지 않습니다.

## 신규 기능

- 확정 좌표 11개와 승인된 노파 위치 (3,1)를 포함한 월드맵. 좌표·샛길·특수길 표시 토글, 경로 제한과 상인 이동 애니메이션.
- 초기 상점-사과 마을 직접 연결 제거, 초기 상점-세계수 파괴, 돼지-사과 옛길, 돼지/사과-미래 신도시 포탈.
- 주간 4일 근무 / 3일 휴식, 1~4일 용사만 방문, 5일차 몬스터 거래 허용/거부 선택. 허용 시 이후 근무일 낮 용사 및 밤 몬스터 영업. 주말(금~일)은 외출 가능하고 휴식일 자리세를 임시 면제.
- 이사 1 왕국 방향 / 이사 2 마왕 방향. 다음 날 해당 마을에서 협력 의사를 밝혀야 진영 확정. 중립 유지 가능. 두 지역 이사 비용 1200G 임시값.
- 사과/왕국의 모루 기술 해금, 바나나 망원경과 당근 퀘스트, 멧돼지 옛길 복구 및 마왕 측 접촉, 미래 장비 거래, 노파와 냉장고, 매직 패스 두 이벤트.
- 장착 장비에 따른 판타지 맵 장애물 상호작용 및 연습 표적 애니메이션. 기존 인벤토리 재사용.
- 20일차 물 부족 안내, 30일차 대전쟁: 거래·연구·당근/멧돼지 퀘스트·미래 장비 거래에 따른 점수 기반 지역 결과, 최종 성 함락, 왕국/마왕 승리 엔딩.
- 기존 제단을 재사용한 대마왕 히든 엔딩. 기존 28개 엔딩 목록에 3개 추가. 기존 LocalStorage 키에 world64 필드 저장.

## 구현 범위와 임시 결정

- 월드맵은 길을 선택하여 연결된 노드 사이를 이동하는 방식이며, 모든 마을을 실제로 걸어 다니는 개별 탑뷰 맵은 아직 미구현. 기존 도시/상점/캐릭터 리소스는 유지. 신규 지역 스토리는 월드맵 지역 패널의 대화 및 선택 방식.
- 대전쟁은 결정된 승패를 지역별로 보여 주는 시뮬레이션 초안이며 실제 지역별 전투 애니메이션 및 모든 종족의 후일담은 아직 없음. 가중치, 미래 장비 비용, 모루 기술 구분, 제단을 통한 대마왕 계승은 임시 기획.
- 5일차 두 선택은 몬스터에게 판매 허용/거부로 해석. 첫 4일 근무, 금~일 휴식으로 해석했으므로 실제 야간 영업은 다음 근무일부터 시작. 기존 낮의 공략 전투는 유지. 기존 서브 엔딩과 업적의 신규 일정에서의 해금 가능성은 전부 재검증하지 못함. 중립 고유 스토리는 의도적으로 미정.
- 저장 파일은 원래 LocalStorage 키 사용. 이전 진행 데이터도 읽지만 신규 월드맵 위치/플래그가 없는 저장은 초기 좌표에서 시작하므로 새 스토리로 검증 권장. 기존 저장 덮어쓰기 전 백업 권장.
- 이 환경에서 npm registry DNS 실패(EAI_AGAIN)로 Vite 빌드 및 실제 브라우저 플레이 테스트를 하지 못함. TypeScript 파서의 JS/JSX 문법 검사와 Node 테스트 14개 통과.

---

# LAST SHOP v0.63

- 자리세 대납 이벤트가 끝난 뒤 상품 해금 및 도전과제 알림을 순차 표시합니다.
- 이전 지역 재고 매각(시장가 60%, 개당 내림)을 회귀 테스트합니다.


## 로컬 실행 (Windows PowerShell)
Node.js 22.12 이상 권장.

```powershell
npm.cmd install
npm.cmd run dev
```

## 배포
GitHub 저장소 루트에 이 폴더의 내용 전체를 올린 뒤 Vercel에서 해당 저장소를 Import 합니다. Framework Vite, Build Command `npm run build`, Output Directory `dist`, Root Directory `./`. 환경변수나 DB 연결은 현재 필요하지 않습니다.

게임 및 엔딩 기록은 브라우저 localStorage에 저장됩니다. 사이트 주소나 브라우저가 바뀌면 기존 저장 기록은 자동 이전되지 않습니다.

## v0.37
초보 시장 아래 출구 → 별도 갈림길. 표지판 E 상호작용, 냉장고 설치 뒤 숨겨진 숲길 탐험. 마을 오른쪽 택시로 이미 해금한 지역 방문 가능(무료). 택시 이동은 상점의 소재지나 자리세를 바꾸지 않습니다.

## v0.38
창고 오른쪽 아래 뒷문에서 E → 별도 배송 마당 → 수령대 앞 E → 배송 받기. 컴퓨터 주문은 다음 날 도착하며, 수령 전까지 보관됩니다. 아래 출구 E로 창고에 복귀합니다. 낮과 밤 모두 방문 가능합니다.

## v0.39
튜토리얼 모드: 자금 무한, 본편 저장과 분리, 이동/게시판/재고/판매/공략/야간 구매/정산 안내. 엔딩 아카이브는 메인 메뉴에서 항상 확인할 수 있습니다. 컴퓨터에서 해외여행표 50,000 G 구매 시 해외여행 엔딩이 열립니다.

## v0.40
튜토리얼 완료 후 스토리·무한 모드 해금. 두 모드 저장을 분리하고 무한 모드에서는 30일 제한과 엔딩 루트를 제거합니다. 매일 적의 체력·공격력·방어력이 증가하며, 30일 이후 용사 능력치도 보정됩니다. 파산하면 해당 도전만 종료되고 최고 기록(공략일·승리·최고 보유 골드·판매량)은 유지됩니다. 기록은 브라우저 로컬 저장이며 온라인 랭킹은 아닙니다.

## v0.41
- 걸어서 맵 이동, 건물과 카운터 충돌, 3중 감시 마법, 인내심 수정, 상품 해금 알림, 모루 Lv.4, 바나나 엔딩 개편.

## v0.42
모루는 속성 부여·교체와 도트 디자인만 지원합니다. 장비 구매 등급은 초보 시장 기본 → 상업 거리 용기사 → 왕국 중심가 성광 → 왕실 상점가 왕가. 일반 소모품은 공통이며 기존 아이템 ID와 재고를 유지합니다. 대장장이 스킬은 속성 부여 비용을 할인합니다.

## v0.44
- 공식 상회/컴퓨터 배송 10% 할인, 쿠폰 추가 적용. 갑옷 수요는 기본 해금 다음 날부터.
- 바나나 왕의 심문 및 8명 기사단, 판매 기록에 따라 변신 또는 새 상점 엔딩.
- 정문 검/방패/갑옷 착용 필수, 수호 기사 3연전 후 마왕 1:1. 부부싸움 이후 숲길 뒷문 해금, 기존 왕가 이야기 조건 유지.

## v0.45
- 공식 상회 왼쪽에 상품 상인 4명(2×2), 오른쪽에 마왕 게시판·속성 상성표·이사 담당 NPC 배치.
- 동일 좌표 기반 충돌 및 E키 상호작용, 기존 거래·이전 기능 유지.

## v0.46
- 일반 상품 구매는 해당 해금일부터 가능. 노파 퀘스트의 피자는 별도 해금 알림. 갑옷 수요는 기본 해금 다음 날부터.
- 공식 상회 왼쪽 상단 마법·물약/식품, 왼쪽 하단 무기·방어구.
- 마왕 4일 주기 (4, 8, 12...일), 스토리 30일 유지. 정문·계승전도 동일 주기. 기존 저장일 및 승리 기록 유지.
- 모루는 검·방패·갑옷부터 시작하는 자동 줄바꿈 상품 격자. 미해금·재고 없음은 선택 불가. 기존 속성 및 디자인 기능 유지.

## v0.47
- 전투 중 갑옷 착용 레이어, 방패와 무기 동시 표시, 무기별 픽셀 모델 및 속성 팔레트.
- 왕좌 계승전 한 번의 공격으로 승리 시 특별 문구. 능력치와 제단 조건은 변경하지 않음.


## v0.48
20 endings, 18 achievements, short optional clues, persistent statue and cosmetics. Existing saves retain endings; new per-run counters begin when updated. Strict perfect-run ending requires new game.

## v0.49
- 4개 지역별 적 능력치/기술 특성 및 전투·성 장식. 전투 효과 및 선택형 합성 효과음, 마왕 등장 장면.
- 기존 캐릭터 PNG 유지. 부부싸움 50% 이후 다음 날 밤 상점 출구에서 택시 컷신. 컷신 완료 뒤 뒷길 해금.
- 동업 용사 3일 준비 및 공동 토벌, 친선 결투, 3개 신규 이야기. 비극 분기는 직접적인 폭력 묘사 없이 장면 전환으로 표현.
- 23개 엔딩용 도트 장면/짧은 애니메이션, 사진형 아카이브 및 다시 보기. 실제 PNG를 localStorage에 저장하는 대신 등장 인물 외형/상점 이름/엔딩 ID 스냅샷을 저장하여 장면을 재구성.
- 바나나 엔딩에 과장된 철거 컷신과 군주 대사 추가. 이전 아카이브와 도전과제 보존.
- 검증: JS/JSX 문법, Node 로직 테스트, PNG 원본 해시 및 ZIP 검사. Vite/React 패키지 오프라인 캐시 없음으로 실제 빌드와 브라우저 전체 플레이는 미검증.

## v0.50 추가 패치
- 직업별 수요, 신규 상품 해금 후 하루 준비 기간. 기존 바나나/거지 예외 유지.
- 배송 수령대, 뒷문 노파/비밀 맵/땅굴, 결혼식장 및 집 배치.
- 디자인 영구 라이브러리와 8칸 핫바, 53색 팔레트(투명 포함) 및 색상 선택.
- 전투 스킵, 타격 애니메이션, 엔딩 다시 감상, 화면 비율 보완.
- `node tests/patch50.test.mjs`, `node tests/story49.test.mjs`로 로직 검사.
- 실제 Vite 빌드 및 Edge 브라우저 검증은 별도 필요.

## v0.51
- 매직 패스 표기 수정. 기존 상품 ID와 저장 데이터 유지.
- 직업별 전열/후열 선호 배치, 열당 최대 3명(6인 파티), 초과 인원 반대 열 배치.
- 전열 우선 피격, 전열이 없으면 후열 피격. 광역 공격은 전체 대상.
- 검사: `node tests/formation51.test.mjs`

### v0.52
- 전자제품 도시: 건물 4곳, NPC 5명; 상위 지역 마을별 추가 시설 2곳과 NPC 4명. 기존 도트 스프라이트 재사용, 건물 충돌 판정과 E 대화 추가. 추가 시설은 배경/대화용이며 기존 전자제품 상점은 구매 가능.
- 이미 발견한 선택형 엔딩은 애니메이션 생략 후 현재 회차 계속 영업 가능. 발견 기록과 결제 등 이미 진행된 거래는 유지. 30일 종료/파산/튜토리얼 등 필수 종료는 기존대로 유지. 아카이브 재생 가능.
- `node tests/patch52.test.mjs`로 지도 충돌/이동/대화 및 반복 엔딩 분기 확인.

### v0.53
- Exact regional inventory, forge and used-goods filtering. Earlier inventory IDs and stock are retained; common consumables remain shared. Regional equipment names and customer preference labels now include the grade.
- Regional wedding records; first-region taxi story remains independent. Later wedding has a demon-king officiant.
- Black-market reputation loss: 3 percentage points per transaction, not per unit.
- Ten walkable facility interiors; cafe costs 30 G for a five-minute 35% speed boost, computer has a 30% breakdown chance per opening, repair costs 150 G. Non-service interiors have dialogue or links to existing menus.
- Second-region stone road, pig customers and pig-village food trade (pizza favor unlock); first-region banana court preserved. Two additional cartoon fantasy endings; rear story becomes available after the return day and requires a held item.
- `node tests/patch53.test.mjs` plus all previous tests. Actual Vite build and browser play not verified in the offline environment.

## v0.54 — 로봇 마을 / 거울 마을
- 3·4번째 마을의 아래 출구에서 갈림길, 왼쪽 새 마을, 복귀 통로를 이용할 수 있습니다. 상위 지역 마왕성 정문 잠금은 기존 유지.
- 로봇 마을: 성광 장비 주문 하루 한 건, 정가 125%, 정비 3건 후 선택형 엔딩.
- 거울 마을: 순서를 뒤집는 퍼즐(하루 한 번 100 G), 성공 후 왕가 커스텀 장비 매입(정가 135%, 하루 한 건), 3회 성공 후 선택형 엔딩.
- 이전 지역을 방문할 때는 대화만 가능하며 거래는 해당 지역에 상점을 둬야 합니다. 엔딩은 스토리 모드 전용. 기존 엔딩 25개 + 신규 2개 = 27개.
- 배경 건물은 장식이며 새 주민 8명과 대표 2명은 대화 가능. 기존 캐릭터 이미지는 변경하지 않았습니다.
- 검증: node tests/patch54.test.mjs 및 기존 자동 테스트, JS/JSX 문법 검사. Vite 실제 빌드/브라우저 미검증.

## v0.55
- 해외여행표 가격 50,000 G. 기존 구매 조건과 엔딩 유지.
- `node tests/travel55.test.mjs`

## v0.56
- 중앙 도전과제 축하 화면과 도트 색종이 폭죽 (4초, 게임 진행 유지).
- 첫 마을 포함 일반 주민 산책 및 대화, 짧은 소문/힌트. 판매 NPC는 기존 위치 유지.
- 27개 엔딩 장면별 스토리보드, 바나나의 은혜 7장면 (마법 소품/연기 코미디), 아카이브 재생 동일.
- 바나나의 성 엔딩 발견 시 새 캐릭터 생성에서 바나나 의상 영구 해금. 기존 바나나 이미지 재사용, 능력치 불변.

## v0.57 캐릭터 메이커
- 새 게임의 캐릭터 만들기 및 영업 중 HUD의 외형 편집에서 32×48 도트 편집 가능.
- 앞/뒤/왼쪽/오른쪽 2프레임씩, 기본/웃음/화남/슬픔/당황/졸림 6표정. 방향별 복사, 반전, 실행 취소, 지우개, 터치 드래그.
- 기존 PNG를 기반으로 한 6가지 기본 외형, 각 방향·표정의 6개 프리셋, 머리·옷 색상과 눈·입·장식 6개 부품 프리셋. 완성 외형 핫바 6개는 로컬에 영구 저장.
- 기존 기본 캐릭터와 엔딩 해금 바나나 의상은 유지. 맵 이동, 거래 초상화, 전투, 엔딩 및 아카이브, 거울 주민에 적용. 마왕 갑옷 및 특수 의상은 기존 우선 순위 유지.
- 기존 저장 체계 유지. Google 로그인, JSON 내보내기·불러오기, 서버 동기화는 추가하지 않음.
- 검증: `node --test tests/*.test.mjs`. 브라우저에서 실제 터치·게임 진행 및 배포는 별도 확인 필요.

## v0.58 엔딩 시네마
- 기존 엔딩 사진의 캐릭터와 배경을 레이어별로 움직입니다. 장면별 입장/퇴장, 걷기 프레임, 축하, 표정, 조명, 소품 이동을 추가했습니다.
- 엔딩 아카이브의 최종 사진은 그대로 유지합니다. 장면당 약 4초, 다음 장면 및 건너뛰기 유지.
- v0.57 Windows 파일명 충돌 수정 포함. 기존 저장 방식 및 도트 원본 유지.

### v0.59
- Ending archive scenes automatically advance, with pause, replay, skip and progress bar. Existing sprites have scene-specific motion and directional frame changes.
- Original synthesized effects for cinematic beats, trading and achievements; sound toggle persisted locally.
- Five celebration bursts, 240 confetti pieces, six-second achievement popup. Reduced-motion preference respected.
- Menu version derived from package.json. Browser/Vite execution not verified in packaging environment.

### v0.60
- 엔딩 장면 2.5초, 장면/대사 2:1 레이아웃 및 큰 글자, 동작 시간 조정.

### v0.61
- 설정은 메인 메뉴와 게임 HUD에서 별도 접근. 아카이브 상단 자동 넘김 ON/OFF, 감상 중 이전/다음, 장면당 2.5초. 볼륨과 설정은 로컬 저장.
- 입구 방향 제한 제거, 맵 진입 잠금 및 키 반복 방지, 창고 복귀 좌표 조정.
- 바나나 의상 전용 방향별 도트, 집 대사 레이어 조정, 이사 트럭 연출.
- 전리품 종류별 합산 표시 및 매각 (부패 날짜별 내부 기록 유지), 식품 탭, 피자 조기 해금, 이전 지역 재고 60% 매입, 지역별 거래가/전리품 수량 증가.
- 실제 브라우저 실행과 빌드는 별도 확인 필요.

## v0.62
- 자동 넘김 OFF: 진행 게이지 숨김. 키 설정 및 기본값 복원.
- 제2마을 컴퓨터 애호가: 컴퓨터 1500G, 코드표 300G, 수리 150G. 기존 루트 유지.
- 컴퓨터 보유, 상호작용 P 설정 후 빈 공간 또는 컴퓨터 앞 P: 가상 디버그 콘솔. 일반 상호작용 우선. 코드표 구매 후 정확한 코드 주문, 정상 배송 다음 날 1개, 유효 주문마다 10% 엔딩 28. 일반 컴퓨터 메뉴에서 전화기 1200G 구매.
- 자동 테스트 12개 및 JS/JSX 구문 검사 통과. 실제 브라우저와 Vite 빌드는 미검증.

### v0.64.1 hotfix
- Initial funds 2500G. Before forge training, story visitors do not demand elemental items.
- Relocation no longer depends on legacy wedding attendance. Map displays eligibility and connected routes to both relocation sites. Existing saved gold remains unchanged.
- Node tests and syntax checks passed; browser build not tested here.

## v0.64.2 월드맵 이동 및 입장 제한
- 스토리 모드 실제 이동 화면: 카메라가 상인을 따라가는 도트 스타일 월드맵. WASD/방향키를 누르면 개방된 길을 따라 걸으며, 연결된 길 버튼도 사용할 수 있다. E로 현재 장소의 입구와 상호작용한다.
- 미니맵은 위치와 도로를 표시하는 보기 전용 지도다. 지도 클릭 이동을 제거했다.
- 휴식일 또는 영업 종료 후에는 첫 이사 전에도 외출할 수 있다. 왕국, 돼지/당근/바나나/사과 마을, 마왕성, 세계수, 신도시는 첫 이사 전 입장 불가: '명성이 부족합니다. 첫 이사를 완료한 뒤 입장할 수 있습니다.' 별도 명성 수치가 아닌 첫 이사 완료 여부를 기준으로 한다.
- 이사 후보, 초기 상점, 노파의 숲은 예외. 기존 상점 운영에 필요한 상회와 시장은 유지. 기존 특수길 잠금 및 파괴된 길은 유지한다.
- 입장 후에는 간단한 지역별 도트 내부 맵에서 주민에게 접근해 E로 대화한다. 지역별 미술은 기본형이며 개별 건물 상세 내부와 NPC 이동은 아직 미구현이다.
- 왕국/마왕 선택 버튼은 같은 조건 함수로 제어하여 선택 후 중복 선택할 수 없게 했다. 기존 진영에 해당하는 선택 확정 안내를 표시한다.
- 2,500G 초기 자금 및 1,200G 이사 비용 유지. v0.64.1 모루 해금 전 속성 요구 방지 유지.
- 검증: Node 테스트 파일 16개, JS/JSX 파싱 검사. npm registry DNS(EAI_AGAIN) 오류로 Vite 실제 빌드 및 브라우저 플레이는 미검증.

## v0.65.1
- Continuous physical world field, centered camera, clamped bounds and collision geometry.
- Existing atlas positions and stories preserved. Open the atlas to view it; the field is directly walkable.
- Automatic monster sales after raid settlement, local purchase phase after all guests leave.
- Weekend 5-minute day / 3-minute night, -15 percentage-point late penalty.
- Faction selection cinematic: kingdom/demon 6:4 to 6.5:3.5 or 5.5:4.5.
- Per-NPC stories and area-specific exterior designs; full castle rooms are a later update.
- Walk profiles and area styles are in src/field65.js for future transport and interiors.
- Run npm ci, npm run dev; test with node --test tests/*.test.mjs.

## v0.65.2
- Field 3240×3000, 2.25× previous area; existing relative locations retained.
- Pig, carrot, banana and apple settlements are built directly into the walking field; interact with residents without loading a village screen.
- Species-shaped buildings, distinct NPC bodies/accessories and 8 unique human resident designs with movement frames.
- Forest density increased; witch and world tree represented by actual ancient trees. Interact at the tree entrance.
- Day/night palettes separated for the local town, and trees moved away from doors and the walkable bottom strip.
- Castle interior expansion remains a later release.

## v0.65.3
- Larger shared exterior, village gates and collision fences.
- The HUD world map is a view-only atlas. Shop exit opens the physical exterior. Shop, official guild, market and wedding interiors return to the same exterior.
- Dialogue uses a negotiation-style portrait panel; only actual kings wear crowns.
- The faction balance appears in the relocation cinematic, not in the persistent field UI.

## v0.65.4
- Roads curve through fence openings; buildings are placed away from path centerlines and spaced apart.
- Camera follows at the map boundary, fewer densely packed trees, no marked road to the witch forest.
- Local taxi conversation stays in the field; older taxi region switching is not used here.
- Village kings, traveler carrot moves only after the carrot quest; hostile faction entry gives a non-graphic game over with retry.
- Rest days may be skipped; monster trading choice starts on day 8. Witch portal available after talking to the witch.

## v0.66.0
- Dedicated royal and demon throne halls: ruler, guards, civilians, existing story roles.
- Field residents wander; traveling merchants offer a recovery potion.
- Delivery parcels are picked up at the rear delivery yard, then deposited in warehouse storage. Capacity 4 + 2 per carry skill level (max 20).
- Skill points on days 3, 6, 9...; boss kills no longer earn points. Purchased skills remain.
- Mounts: horse 850 G, banana car 2200 G, apple car 2400 G. Mount ownership is saved; no mount in pig village.
