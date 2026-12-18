# 개발 인수인계 상태
- 기준 원본: LAST-SHOP-v0.66.0.zip, package.json 0.66.0 확인. 로컬 D:\last-shop-web 실제 버전은 아직 미확인.
- v0.67-preview 및 development 중간본 존재. PREVIEW_STATUS.md는 development ZIP 내부 기록 원문이며 완료 증거가 아니다. 이전 채팅은 21개 중 16개 통과/5개 실패라고 보고했으나 내부 기록은 legacy 실패 4개라고 적혀 있어 재실행 필요.
- 이전 환경 npm 설치/브라우저 빌드 실패 보고. 로컬에서는 node_modules가 화면에 보이지만 정상 여부는 미확인.
- 이 인수인계 패키지는 소스 수정이 아니라 문서/원본 지도 전달이다. 모든 체크 항목은 재검증 전 미완료.
## 다음 작업
1. 현재 폴더와 package.json, git status, Node/npm 버전 확인. 기존 AGENTS.md가 있다면 병합.
2. node --test tests/*.test.mjs 및 npm.cmd run build 실행, 필요 시 npm.cmd ci. Windows PowerShell 기준. 테스트 전용 저장/브라우저 프로필 사용.
3. BUG_LIST → 월드맵/충돌 → 마을/퀘스트 → 밀매상 → 몬스터/경제 → 상점 편집 → 튜토리얼 → 통합 검증 순서로 진행.
4. 매 단계 아래 기록을 갱신하고 중단 시 다음 단계부터 재개.
## 기록 양식
날짜 / 작업 ID / 수정 파일 / 결정 및 근거 / 실행 명령 / 통과·실패·미실행 / 남은 문제 / 다음 작업.

## 2026-12-16 / V067-01 개발 시작
- 로컬 0.66.0, Node v26.1.0, npm 11.13.0. git status --short, git diff --stat, git diff --cached --stat 확인. 기존 수정 및 미추적 에셋 유지. 인수인계 중간본과 달리 로컬 기준 node --test tests/*.test.mjs 19/19 통과, npm.cmd run build 성공. 재설치 불필요.
- src/field65.js B01 필드 산책 주민·떠돌이 상인 겹침 시 통과, 고정 NPC 및 지형 충돌 유지. 다른 실내·마을 동선 미검증.
- src/App.jsx, src/shop.css 새 게임 2000G, 저장 복원 경로 유지. B02 공통 실내 플레이어에 상자·수량 표시, B08 스킬 0P 포함 고정 폭. B03 기존 3일당 1P 유지, 추가 토벌 보상 미확정.
- src/dealerRating.js, transactions.js, usedGoods.js B09 평점 5점 척도에서 판매 1개당 0.1 차감. 중고품도 동일 적용. tests/patch53.test.mjs, patch61.test.mjs 기존 거래당 3%p 검증을 최신 개당 2%p 기준으로 변경.
- src/terrain67.js 원문 내 JSON과 WORLD_MAP.json 전체 일치 확인. WEBP 번호 위치 참조. 1320개 구간, 기본 풀밭, objects 별도, stock 제외. 아직 기존 필드와 연결 전.
- PowerShell 첫 편집 시 파이프 한글 인코딩 오류로 중단, UTF-8 지정 후 재실행 성공. tests/start67.test.mjs 추가 후 node --test tests/*.test.mjs 22/22 통과(전체 타일, NPC 겹침, 거래 일괄·단건·하한·거부). npm.cmd run build 성공, JS 545.40 kB 경고. 브라우저 실기·저장 복원 미실행.
- 다음 작업 B01 나머지 공간, B02/B08 화면, B04~07 재현 및 수정 → 지도 좌표·충돌·동선 연결 → 마을/퀘스트, 밀매상, 몬스터/경제, 상점 편집, 튜토리얼, 통합 검증. 개발 ZIP만 생성, 버전 유지, 배포 없음.
## 2026-12-16 / V067-01 배포
사용자 승인 후 dist만 .vercel/release67에 준비. vercel deploy .vercel/release67 --prebuilt --prod --yes 최초 fetch 실패, 네트워크 권한 재시도 READY (dpl_J1bP1DyXBXSYYGXJm9FBP4GtS7jM). https://last-shop-plum.vercel.app/ Node fetch로 HTML, JS, CSS, guest-imp.png 모두 200 및 원본 바이트 일치. 실플레이 미실행. 다음 작업은 위 기록과 동일.

## 2026-12-16 / V067-02 표지판·울타리, B04, B06
- git status --short, git diff --stat, package.json과 이전 기록 확인. 기존 좌표와 충돌 유지. src/field65.js에서 겹친 입구 병합, src/VillageArt67.jsx 및 WorldWalk.jsx에 7지역 40개 방향·잠김 표지판, 목재 난간과 마을색 기둥 적용. 현행 지도용이며 원본 지도 이식 시 입구 재계산 필요.
- src/App.jsx, world64.js 특수 손님 등장·표시·대화를 정산 및 몬스터 영업 종료 후로 통일. 휴식일·지각·최종일은 제외하는 임시 결정. 메뉴 v0.67 개발판 02 표시, 패키지는 0.66.0 유지.
- src/walkPose67.js, App.jsx, WorldWalk.jsx 기본 전진 프레임 하단 12% 교대 반전. 직접 그린 캐릭터와 바나나 의상은 보존. B05 기존 노파 렌더링은 배송 마당에서 확인, 창고 출현 재현 못함.
- tests/village67.test.mjs 추가. node --test tests/*.test.mjs 25/25, npm.cmd run build 성공(JS 548.01 kB 경고). git diff --check 확인. Vite + Chrome --headless --dump-dom 임시 프로필에서 첫 검사 캐시 모듈 경로 오류, Vite import로 수정 후 메뉴와 별도 마운트한 WorldWalk 초기 상점 표지판 6개 DOM 확인. 실제 보행 애니메이션·거래·저장 플레이 미검증.
- Compress-Archive 소스 중간본 LAST-SHOP-v067-dev-02.zip. 배포 및 푸시 없음. 다음 B05 재현, B06 화면 검증, B07 상품, 원본 지도와 입구·문지기 연결 후 나머지 UPDATE_V067 항목 진행.
## 2026-12-17 / V067-02 배포
사용자 승인. node --test tests/*.test.mjs 25/25, npm.cmd run build 성공(548 kB 경고). dist 파일로 vercel deploy .vercel/release6702 --prebuilt --prod --yes 성공. dpl_37co8PNPRe2eponuSAiR8eLgqqj2. https://last-shop-plum.vercel.app/ HTML JS CSS 200 및 바이트 일치, Chrome 임시 프로필 메뉴 개발판 02 확인. 실제 플레이 미검증, 다음 작업 위와 동일.

## 2026-12-17 / V067-03 개발 중간본
- 작업 전 git status --short, git diff --stat, package.json 확인. v0.66.0 및 기존 로컬 작업 유지. 메뉴 표기만 v0.67 개발판 03. 실제 배포·GitHub push 미실행.
- src/shopRegion67.js, App.jsx, adventure.js, marketRules.js, world53.js. B07 저장된 world64.home으로 판매, PC 주문, 모루, 매입 및 이전 재고 판정. move1 용기사, move2 성광 임시 매핑. 기존 region·결혼·임대료 유지. B05 배송 마당에서만 노파 대화 허용, 창고 노파 원신고 미재현.
- src/monster67.js, App.jsx. 기존 직업 상품 풀, 종족 3종, 성격 3종, 추가 상품 조건부 판매. 추가품은 기본 제시가, 영업 집계는 거래당 한 번. src/dealer67.js, transactions.js, field65.js, WorldWalk.jsx. 근무 4일 뒤 밀매상 4개 후보지 순환 및 땅굴 초기화, 휴식일 직접 방문으로 해금. 위치는 각 집 기준 상대 좌표. 구 저장은 다음 주기까지 유지.
- src/layout67.js, Layout67.jsx, App.jsx, World64.jsx, shop.css. 이사 전 편집 및 이사 후 HUD에서 벽면 진열대 2개와 게시판 순서 변경, 게시판 상호작용 좌표 저장. 자유 좌표 배치 미지원.
- src/map67.js, field65.js, WorldWalk.jsx, World64.jsx, world64.js, VillageArt67.jsx. 원본 256×256, 타일 24px. 기존 위치 스키마 654는 670으로 전환 시 해당 지역 안전 위치에서 시작. 지역 중심은 원문 흙길과 WEBP에 맞춤. 노파 숲 (124,238), 세계수 (225,40), 산은 그 위쪽 임시 그림. 흙길 구역은 지형에 반영, 울타리 외곽은 기존 규격 유지. 물·절벽 충돌 및 다리, 숲에서 도로·입구 주변을 제외한 나무 5773개, 도끼·톱 제거 영구 저장. 포탈은 노파 숲과 신도시만 허용.
- 문지기 4개 마을과 두 성은 첫 이사 또는 미장착 일반 물품 1개 전달로 해금(임시 품목 guardNeeds). 상점 지역은 통행 허용. 공격 시도는 기절 안내 및 기존 휴식일 하루 경과 사용. src/guide67.js, App.jsx. 기존 독립 연습 모드 유지, 본편에 행동 성공 기반 목표 및 숨기기/다시 보기 추가. 진열은 배치 저장으로 안내. 전체 과정을 독립 연습 모드에서 재현하지는 않음.
- tests/field65.test.mjs 기존 4320×4000과 가상 강 기준을 6144×6144와 실제 호수로 변경. tests/world64.test.mjs 돼지·사과 포탈 직접 이동 기대를 최신 노파 숲 경유 조건으로 변경. 초기 전체 검사 두 실패(당근·바나나 지도자 도로 충돌과 인접 표지판 겹침) 위치와 울타리 구간 병합 수정 후 통과.
- tests/commerce67.test.mjs, map67.test.mjs 추가. node --test tests/*.test.mjs 34/34 통과. node tests/browser67.mjs 별도 프로필에 합성한 8일차 몬스터로 실제 버튼 거래·저장 복원·게시판 이동 저장·필드 DOM 확인 통과. npm.cmd run build 성공(JS 588.38 kB 경고). git diff --check 통과. Compress-Archive LAST-SHOP-v067-dev-03.zip.
- 남음: 원본 베이지 구역과 울타리 경계 세부 정렬, 산 지형 상세, 구 저장과 새 게임으로 전 구간 실플레이(보행·문지기·이사·노파·주기 전환·튜토리얼·엔딩), 이사 직후 외관·거래 및 목표 안내 점검. 최종판 판정 보류.
## 2026-12-17 / V067-03 배포
사용자 승인 후 node --test tests/*.test.mjs 34/34, npm.cmd run build 성공(JS 588.38 kB 경고). dist로 vercel deploy .vercel/release6703 --prebuilt --prod --yes 성공(dpl_6ibK81x2xUexBsBraoYU7Lvo1jc7). 공개 주소 https://last-shop-plum.vercel.app/ HTML·JS·CSS 200, 로컬 파일과 바이트 일치. 별도 Chrome 프로필에서 메뉴 v0.67 개발판 03 확인. GitHub 푸시 없음. 전체 플레이·저장 호환 검증 등 남은 작업은 위와 동일.

## 2026-12-17 / 통합 추가 업데이트 04 진행
- AGENTS.md, handoff 문서·원본 지도, git status --short, git diff --stat, package.json 및 개발판 03 소스 재확인. 기존 로컬 수정 보존. 이번 요청에 따라 푸시·배포 없음.
- src/forestConfig.js, forestry.js, ToolBench.jsx, field65.js, App.jsx, WorldWalk.jsx, world64.js. 신규 2700 G, 신규 도구 미보유, 구 저장에 명시된 도구 보존. 창고 모루 직접 주문(임시 120/150 G), 수리(임시 5 G/점), 강화·장착, 좌표와 벌목 일자, 그루터기·이틀 후 재생. 예전 true 기록은 날짜가 없어 최초 변환일 기준. tests/forestry.test.mjs 및 map67.test.mjs 개별 통과.
- src/districts.js, signs.js, VillageArt67.jsx, World64.jsx, guide67.js, field65.js. 거주지 경계·문지기, 57개 표지판과 대화, 마을별 주민과 이사 담당자, 결혼식 연동, 왕국 우회 차단. 초기 실패는 영구벽이 돼지 북문 중심과 가까웠고 기존 테스트가 이사 후에도 골목시장을 기대했기 때문. 벽 중심 x=822, 새 요구에 맞춰 tests/field65.test.mjs 변경.
- src/dealer67.js, world64.js, App.jsx, WorldWalk.jsx. 초기 골목시장 유지, 이사 후 6인 13지점 순환 및 개별 땅굴. tests/commerce67.test.mjs를 실제 분산 거래와 전체 후보지 도달성 검사로 교체. src/NightField.jsx, shop.css, world64.css 등 야간 조명, 근무·휴일 240초, 날짜 중복 처리 방어. tests/world65.test.mjs 밤 경계 479→539초 및 지각 후 외출 제한으로 변경.
- tests/districts.test.mjs 추가, node --test tests/*.test.mjs 43/43 통과. npm.cmd run build 성공(청크 경고). node tests/browser67.mjs, node tests/browser67.mjs --integration(추가 tests/browser04.mjs) 별도 테스트 저장으로 Chrome 거래·배치·필드·야간 마스크·이사 확인·도구 주문·강화·밀매상 발견·근무일 밤 종료 통과. git -c core.safecrlf=false diff --check 통과. 다음 UI 동선 및 기존 저장·중복 처리 추가 확인, 문서와 ZIP 정리.
### 개발판 04 최종 로컬 검증
- 2026-12-17. 주민 산책과 떠돌이 상인의 표지판 경로 충돌 추가 점검 후 src/signs.js에 이동 경로 제외 반영. src/World64.jsx 마지막 1분 경고를 480초 시점으로 조정. src/transactions.js 휴일 스킵과 일반 경과는 같은 날짜의 부패 판정을 공유한다. 왕국 예식 안내는 기존 rollWedding·attendWedding을 재사용한다.
- tests/browser04.mjs 땅굴 진입 테스트는 처음 좌표만 바꿔 실패했다. 실제 이동 키를 누른 상태에서만 포탈이 작동하므로 방향키 입력으로 바꿨고 정상 통과했다. 프로덕션 포탈 조건은 유지했다.
- node --test tests/*.test.mjs 최종 46개 통과, 실패 0. tests/field65.test.mjs에서 이동 가능한 영역 기준 표지판·주민 접근성 확인. tests/districts.test.mjs에 결혼 이벤트 보상 중복, 부패·배송, 이동 상인과 표지판 충돌 추가.
- node tests/browser67.mjs 및 node tests/browser67.mjs --integration 모두 Chrome 임시 프로필에서 통과. 테스트 전용 상태로 몬스터 복수 판매, 저장, 가구, 필드, 근무일 문지기 대사, 낮 표지판 읽기, 야간 조명 마스크, 이사 1 확인 전후 잔액, 도끼 주문·착용·강화, 미미 발견 및 배송 마당 땅굴 재방문, 근무일 밤 만료 확인. 이사 2·다른 상인의 전 과정은 브라우저로 미실행.
- npm.cmd run build 성공. JS 604.91 kB 청크 경고. git -c core.safecrlf=false diff --check 통과. GAME_DESIGN.md, BUG_LIST.md, DEV_PROGRESS.md 갱신. 소스 묶음 LAST-SHOP-v067-dev-04.zip. 패키지 0.66.0 유지, 화면 v0.67 개발판 04. GitHub 푸시·Vercel 배포 없음.
- 다음 작업은 기기별 조명과 가독성, 실제 장기 저장·모든 엔딩, 이사 2 경로 및 상인별 브라우저 검수. 개인 저장 및 비밀값에 접근하지 않았다.

## 엔딩 연결 부분 수정
ENDING_REPORT.md 참조. Node 테스트 48/48 통과, 빌드 및 브라우저 검증 미완료.

## 2026-12-17 · 안정화 개발판 05

- git status -sb, git diff --stat, git diff --cached --stat, git ls-remote origin HEAD 확인. 원격과 로컬 8b89c90 일치, 시작 시 변경 없음. GitHub 푸시와 배포 미실행.
- handoff/STABILITY_05.md에 항목별 파일, 원인, 임시값, 수정 및 검증 범위를 기록했다. package.json, package-lock.json, App.jsx 표시를 개발판 05로 맞췄다.
- 기존 node --test tests/*.test.mjs 48/48. 버전 정규식의 0.66 상한으로 1회 실패하여 tests/cinema59.test.mjs에 개발판 형식과 0.67을 추가했다. tests/districts.test.mjs는 모든 NPC 유지 검사를 일반 주민에게 유지하고 완료된 지점 담당자 부재를 검사한다. tests/village67.test.mjs에서 실제 편집 프레임을 명시했다. tests/commerce67.test.mjs와 tests/stability67.test.mjs에서 예산, 시계, 보행, 부탁, 양쪽 이사와 제단, 숲, 전리품을 검사한다. 최종 55/55 통과.
- tests/browser04.mjs, tests/browser67.mjs 확장. 샌드박스 Chrome GPU 초기화 실패 후 임시 프로필로 권한 승인 실행. 병렬 실행 시간 초과, 충돌 지형에 둔 테스트 좌표, 8일차 선택과 새벽 연출 대기 누락을 수정했다. node tests/browser67.mjs, node tests/browser67.mjs --integration, node tests/browser67.mjs --integration --mobile 순차 실행 모두 통과. 창 옵션은 1440×800 및 420×860.
- npm.cmd run build 성공. JS 607.93 kB 번들 경고. git diff --check 통과. 소스 ZIP은 추적 파일과 새 소스·테스트·보고서로 구성하고 기존 ZIP 및 개인 데이터는 제외한다.
- 다음 검증은 실사용 저장, 전체 화면 전환, 모든 NPC의 시각 확인, 숲 엔딩 포함 장기 회차다.

## 2026-12-18 · 0.67.0-dev.7
- git status -sb, git diff --stat, git diff --cached --stat, git ls-remote origin HEAD 확인. 최초 네트워크 제한 후 승인 환경에서 3136ab4 일치. 기존 로컬 ZIP과 로그 유지. 푸시·배포 없음.
- handoff/STABILITY_07.md에 10건별 파일, 변경점, 재현 범위와 미검증 기록. package.json, package-lock.json, App.jsx 개발판 07. 정식 승격 보류.
- tests/map67.test.mjs는 수락 전 물품 전달 금지와 수락 후 기존 검사, tests/village67.test.mjs는 기존 앞 방향 전용 기대를 사방 교대로 변경. tests/stability07.test.mjs 4건 추가. tests/browser04.mjs에 야간 카메라 범위와 여백 검사 추가.
- node --test tests/*.test.mjs 66/66. npm.cmd run build 성공, JS 618.38 kB 청크 경고. git -c core.safecrlf=false diff --check 통과.
- node tests/browser67.mjs 및 --mobile, --integration, --integration --mobile 통과. 샌드박스 Chrome 캐시 접근 실패 후 승인 환경에서 임시 프로필로 재실행. 1440×800, 420×860.
- node tests/simulate06.mjs 실행. 흥정 0단계 500/500 파산(중앙 17일), 8단계 0/500 파산, 무한 8단계 0/30 파산. 경제 조정 없이 추후 검토.
- 다음 작업은 사용자 장기 저장에서 노파·담당자·묶음 소실 재현, 실제 전체 화면 및 의상별 보행 육안 검사, 전 엔딩 완주. 소스 LAST-SHOP-v067-dev-07.zip.
