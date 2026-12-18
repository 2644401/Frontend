# QuickMart - 인터넷 쇼핑몰 UI 프로토타입

쿠팡과 같은 빠른 배송에 중점을 둔 가상 인터넷 쇼핑몰입니다. 프레임워크 없이 HTML, CSS, JavaScript로 만들었습니다.

![홈 화면](docs/home.png)

## 기능
- 상품명 검색, 결과 없음 안내
- 찜 토글, 개수 표시, 찜 목록
- 장바구니 담기, 수량 변경, 삭제, 합계, 주문 (로그인 필요)
- 회원가입, 로그인, 로그아웃, 로그인 상태 유지

| 검색 | 장바구니 |
|---|---|
| ![검색](docs/search.png) | ![장바구니](docs/cart.png) |

## 구성도

```mermaid
flowchart TD
    U["사용자"] --> H["index.html<br>화면, 모달, 슬라이드 패널"]
    C["css/style.css<br>스타일"] -.-> H
    H --> P["js/products.js<br>상품 목록, 검색"]
    H --> A["js/auth.js<br>회원가입, 로그인"]
    H --> K["js/cart.js<br>장바구니, 찜"]
    P --> K
    A --> S[("브라우저 localStorage")]
    K --> S
```

### 주문 흐름

```mermaid
flowchart LR
    A["상품 검색"] --> B["장바구니 담기"] --> C["주문하기"] --> D{"로그인 상태?"}
    D -- "아니요" --> E["로그인 창 표시"]
    D -- "예" --> F["주문 완료 안내<br>장바구니 비움"]
```

## 실행
`index.html`을 브라우저에서 엽니다. VSCode에서는 Live Server의 `Go Live`를 사용합니다.

## 구조
| 파일 | 역할 |
|---|---|
| `index.html` | 화면 구조, 모달, 슬라이드 패널 |
| `css/style.css` | 스타일 |
| `js/products.js` | 상품 데이터, 카드 렌더링, 검색 |
| `js/auth.js` | 회원가입, 로그인, 세션 |
| `js/cart.js` | 장바구니, 찜 |

## 한계
- 데모용이라 모든 데이터를 브라우저 `localStorage`에 저장합니다.
- **비밀번호가 암호화 없이 저장되므로 실제 비밀번호를 입력하면 안 됩니다.**
- 주문과 마이페이지는 안내창만 표시하며, 카테고리 메뉴는 동작하지 않습니다.

## 개선 계획 (미구현)
- 검색: Elasticsearch 기반 search-service
- 장바구니: Redis + cart-service
- 인증: Spring Security + JWT, BCrypt 해시, PostgreSQL

## 본인 역할
개인 과제로 개발했습니다. 구현 범위는 화면 구성, 검색, 찜, 장바구니, 회원가입과 로그인입니다.

## 직무 연관성
사용자 입력을 처리하고 상태에 따라 화면을 다시 그리는 작업은 풀스택 개발의 프론트엔드 기본기에 해당합니다. 다음 단계로 서버를 붙여 백엔드 역량을 키우려 합니다.
