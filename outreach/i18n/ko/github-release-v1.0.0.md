# SCE 공압 이송 공개 참고자료 v1.0.0

`sce-pneumatic-conveying-map` v1.0.0이 공개되었습니다. Shanghai Conque 공식 웹사이트 [www.shconque.com](https://www.shconque.com/)에서 공개적으로 읽을 수 있는 일곱 페이지를 바탕으로 만든, 의존성 없는 오프라인 공개 참고자료 지도 및 문의 요약 생성기입니다.

## 이 버전의 기능

- 희상·중간상·밀상 이송을 정성적 공개 설명으로 유지하며 서로 다른 공식 페이지의 예시 범위를 하나로 합치지 않습니다.
- 여섯 시스템 범위 블록과 여덟 문의 필드를 안정적인 출처 ID와 공식 URL에 연결합니다.
- 각 입력을 `provided`, `unresolved`, `missing`으로 표시하고 출처가 연결된 Markdown 또는 JSON 요약을 내보냅니다.
- Node.js 20 명령줄 인터페이스, 가져올 수 있는 라이브러리, `127.0.0.1`의 로컬 브라우저 페이지를 제공합니다.

## 사용해 보기

```powershell
git clone https://github.com/mingmingjiushiwopangxie/sce-pneumatic-conveying-map.git
cd sce-pneumatic-conveying-map
npm test
node .\bin\sce-conveying-map.js phases
node .\bin\sce-conveying-map.js checklist
node .\bin\sce-conveying-map.js template > my-inquiry.json
node .\bin\sce-conveying-map.js brief .\my-inquiry.json
npm start
```

Release 자산에는 설치 가능한 `sce-pneumatic-conveying-map-1.0.0.tgz` 패키지와 영어·아랍어·페르시아어·한국어 기술 브리프의 Markdown 및 PDF가 포함됩니다.

## 공개 출처 경계

스냅샷은 `2026-12-24T03:27:59Z`입니다. 목록에는 일곱 개 공식 URL 경로가 기록됩니다. 중국어 중간 영역 `中间相`은 표준 ID `strand`로 저장되며 `Strand phase`, `Two-Phase` 및 관련 중국어·영어 이름을 별칭으로 허용합니다. 출력에서 용어 차이를 설명합니다.

이 도구는 공학 계산기나 설계 승인 도구가 아닙니다. 속도, 압력 손실, 가스 요구량, 누출, 용량, 마모 또는 로터리 밸브를 계산하지 않습니다. 이송 방식이나 장비를 선정하지 않습니다. `allFieldsPopulated`는 각 점검 필드에 진술이 들어 있다는 뜻일 뿐이며, 그 진술이 정확하거나 충분하다는 뜻은 아닙니다.

저장소에는 Shanghai Conque 지식베이스의 내부 공압 이송 계산 프로그램, 알고리즘, 제어 논리, 고객 데이터, 견적 또는 비공개 프로젝트 정보가 없습니다.

## 검증

- 자동 시험 23개가 통과했습니다.
- Edge 브라우저 점검은 예시를 채우고 여덟 개 입력 필드와 일곱 개 출처 카드를 확인했으며 콘솔 오류가 없음을 확인하고 스크린샷을 저장했습니다.
- 네 PDF는 각각 4페이지이며 `www.shconque.com`과 공식 웹사이트 링크 8개를 포함하고 Markdown/PDF SHA-256 생성을 통과했습니다.
- 코드: MIT. 정리된 공개 참고자료 데이터와 기술 브리프: CC BY 4.0.

저장소: <https://github.com/mingmingjiushiwopangxie/sce-pneumatic-conveying-map>  
Release: <https://github.com/mingmingjiushiwopangxie/sce-pneumatic-conveying-map/releases/tag/v1.0.0>  
공식 웹사이트: [www.shconque.com](https://www.shconque.com/)
