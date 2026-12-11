---
title: 홈페이지 월세 탈출 실전 1 - GitHub Pages HTTPS가 14시간 안 붙은 이유(bad_authz), 풀린 건 11분
description: 회사 도메인을 GitHub Pages에 연결했는데 인증서가 14시간 동안 나오지 않았습니다. 도메인을 지웠다 넣었다 다섯 번 한 게 원인이었습니다. DNS 확인, 한 번만 다시 등록, 10분 기다리기로 11분 만에 풀었습니다.
date: 2026-12-11
series: 홈페이지 월세 탈출
---

# 홈페이지 월세 탈출 실전 1 - GitHub Pages HTTPS가 14시간 안 붙은 이유(bad_authz), 풀린 건 11분

[본편 6편](/blog/2026-12-08-soap-workshop-domain)까지는 가상의 공방 홈페이지로 실습했습니다. 실전편은 같은 방법으로 **지인 회사의 실제 홈페이지**를 옮기면서 겪은 일을 적습니다. 회사 이름과 도메인은 가리고 `회사도메인.com`으로 씁니다.

첫 이야기는 HTTPS입니다. 이미 쓰고 있던 회사 도메인을 GitHub Pages에 연결했는데, 인증서가 밤새 나오지 않았습니다.

## 결론부터

| 항목 | 결과 |
|---|---|
| 증상 | `Certificate Request Error`, 1 of 3에서 멈춤, Enforce HTTPS 체크 불가 |
| 막혀 있던 시간 | 약 14시간 (12월 7일 19:51 ~ 8일 09:40) |
| 원인 | 도메인을 지웠다 다시 넣기를 다섯 번 반복 → 인증서 요청이 `bad_authz` 상태로 꼬임 |
| 해결에 걸린 시간 | 11분 (09:41 ~ 09:52) |
| 비용 | 0원 |
| 도메인 회사 설정 | 문제없었음 (손대지 않음) |

- **인증서가 안 나온다고 Remove → Save를 반복하지 마세요.** 이게 14시간을 만든 원인입니다.
- 순서는 이렇습니다. **DNS가 맞는지 확인 → 도메인을 비우고 1~2분 기다리기 → 딱 한 번 다시 넣기 → 10~15분 손대지 않기.**

## 1. 무엇을 하다가 막혔나

지인 회사는 도메인을 이미 갖고 있었습니다. DNS는 도메인 등록 업체(후이즈)에 있었고요. 저는 그 DNS에 GitHub Pages 주소 기록을 넣었습니다. 루트 도메인에 A 기록 4개(`185.199.108.153` ~ `185.199.111.153`), `www`에 CNAME 1개입니다. 그다음 GitHub 저장소 **Settings → Pages → Custom domain**에 회사 도메인을 적었습니다. 이 과정은 다음 편에서 따로 다룹니다.

여기까지가 12월 7일 저녁 7시 51분입니다. 그런데 GitHub 화면이 이렇게 멈춰 있었습니다.

![DNS Check in Progress, 1 of 3, Certificate Request Error. 아래 Enforce HTTPS는 누를 수 없습니다](/images/2026-12-11/cert-error.jpg)

- `DNS Check in Progress`
- `TLS certificate is being provisioned… 1 of 3`
- `Certificate Request Error: Certificate provisioning will retry automatically in a short period, please be patient.`
- **Enforce HTTPS** 칸은 회색이라 누를 수 없음

"자동으로 다시 시도한다, 기다려 달라"고 하는데 기다려도 그대로였습니다.

## 2. 헛짚은 시도 - 지웠다 넣었다 다섯 번

[6편](/blog/2026-12-08-soap-workshop-domain)에서 Check again을 한 번 더 누르자 풀렸던 기억이 있었습니다. 그래서 이번에도 "한 번 새로 고치면 되겠지" 하고 도메인을 지웠다가 다시 넣었습니다.

| 시각 | 한 일 |
|---|---|
| 19:52 | 지움 → 17초 뒤 다시 넣음 |
| 23:01 | 지움 → 11초 뒤 다시 넣음 |
| 23:09 ~ 03:02 | 지움 → 다시 넣음 → 또 지움 → 다시 넣음 |
| 05:15:07 | 지움 → **1초 뒤** 다시 넣음 |

화면은 끝까지 같았습니다. 다시 넣을 때마다 GitHub가 저장소에 `Delete CNAME`, `Create CNAME` 커밋을 직접 만들었고요. 제 PC에서 작업하던 저장소는 그때마다 pull을 받아야 했습니다.

## 3. 진짜 상태는 화면에 없었다 - bad_authz

다음 날 아침 9시 35분, 화면 대신 GitHub Pages 정보를 API로 직접 조회해 봤습니다(`gh api repos/<계정>/<저장소>/pages`). 화면에는 없던 값이 있었습니다.

```json
"https_certificate": {
  "state": "bad_authz",
  "description": "The ACME authorization is in a bad state. We need to start over."
}
```

"인증서 발급 기관(Let's Encrypt)에 넣은 확인 요청이 꼬였으니 처음부터 다시 해야 한다"는 뜻입니다.

제가 본 흐름은 이렇습니다. 처음 등록한 시각은 DNS를 바꾼 직후였습니다. 그래서 발급 기관이 아직 옛 주소를 보고 확인에 실패했을 것으로 봅니다. 그 뒤로는 1~17초 간격으로 지우고 넣었는데, 앞의 실패가 정리될 틈이 없었습니다. "처음부터 다시"를 하려던 제 행동이 오히려 처음부터 다시 할 틈을 막고 있었던 셈입니다.

API를 쓰지 않는 분은 이 값을 볼 일이 없습니다. 위 화면의 `Certificate Request Error`가 몇 시간째 그대로라면 같은 상황을 의심해 보세요.

## 4. 해결 - DNS 확인, 한 번만 다시, 10분 기다리기

### 1단계: DNS가 정말 맞는지부터 본다

DNS가 틀렸다면 몇 번을 다시 넣어도 실패합니다. 그래서 도메인 회사 설정을 다시 건드리기 전에 확인부터 했습니다.

| 확인한 것 | 결과 |
|---|---|
| 루트 도메인 A 기록 4개 | 네임서버 4곳 모두 GitHub 주소 4개 |
| `www` CNAME | 네임서버 4곳 모두 `계정.github.io` |
| 남은 옛 기록 | 옛 IP 없음, AAAA 없음, 발급을 막는 CAA 없음 |
| 상위(.com) 위임 | 정상, DNSSEC 안 씀 |
| `http://` 접속 | 루트는 200(`Server: GitHub.com`), `www`는 301로 루트로 넘어감 |

전부 정상이었습니다. **도메인 회사 쪽은 문제가 없었습니다.** 꼬인 건 GitHub 쪽 인증서 요청 하나였습니다. 이럴 때 DNS를 또 고치면 퍼지는 시간만 다시 기다리게 됩니다.

DNS 확인은 클로드에게 "이 도메인의 A 기록과 www CNAME이 GitHub Pages를 제대로 가리키는지 확인하는 방법 알려줘"라고 물으면 따라 할 만한 방법을 알려 줍니다.

### 2단계: 도메인을 비우고, 바로 넣지 않는다

1. **Settings → Pages → Custom domain** 옆 **Remove**
2. **바로 다시 넣지 않습니다.** 저장소의 `CNAME` 파일이 지워지고 Pages가 원래 주소(`계정.github.io`)로 다시 빌드를 마칠 때까지 1~2분 기다립니다.

### 3단계: 딱 한 번 다시 넣고 손을 뗀다

1. Custom domain에 도메인을 다시 적고 **Save**
2. 직후 1~2분은 화면에 **예전 오류가 그대로 보입니다.** 여기서 또 지우면 처음으로 돌아갑니다.
3. 그냥 둡니다.

약 10분 뒤 화면이 바뀌었습니다. 초록색 `DNS check successful`과 함께 `Certificate Requested: Authorization created`가 떴습니다. 새 확인 요청이 만들어졌다는 뜻입니다.

![초록 DNS check successful, 1 of 3 Authorization created](/images/2026-12-11/auth-created.jpg)

그리고 1분 뒤 `3 of 3`, `Certificate Active`.

![3 of 3 Certificate Active. 인증서가 나왔습니다](/images/2026-12-11/cert-active.jpg)

09시 41분에 시작해 09시 52분에 끝났습니다. **11분**입니다.

### 4단계: Enforce HTTPS 켜고 주소 세 개 확인

인증서가 나오고 페이지를 새로 고치면 **Enforce HTTPS** 칸을 누를 수 있습니다.

![Enforce HTTPS 체크 완료](/images/2026-12-11/https-enforced.jpg)

켠 뒤 세 주소를 확인했습니다.

- `https://회사도메인.com/` → 200, 정상
- `https://www.회사도메인.com/` → 301, 루트로 넘어감
- `http://회사도메인.com/` → 301, `https://`로 넘어감

인증서 만료일은 2027년 3월 8일입니다. GitHub Pages가 알아서 갱신하니 직접 할 일은 없습니다. 도메인 연장만 챙기면 됩니다.

## 그래도 안 풀리면 (이번엔 쓰지 않은 방법)

이번에는 11분 만에 풀려서 아래 방법은 쓰지 않았습니다. 하루가 지나도 그대로일 때 해 볼 후보로만 적어 둡니다.

1. **GitHub 커뮤니티나 고객지원에 문의**: 저장소 주소, 도메인, "DNS 정상 확인, bad_authz 상태 초기화 요청"을 적습니다.
2. **Cloudflare를 앞에 두기**: HTTPS는 바로 되지만 DNS를 Cloudflare로 옮겨야 합니다. 회사 메일 기록(MX, SPF 같은 TXT)을 빠짐없이 옮기지 않으면 메일이 끊깁니다.

## 덧붙임 - 12월 11일에는 처음부터 안 꼬였다

12월 11일에 실습용 주소(`lab.bomnalworks.com`)를 다시 연결할 일이 있었습니다. 이번에는 순서를 바꿨습니다. **DNS 기록을 먼저 넣고**, 구글·클라우드플레어 공용 DNS에서 새 값이 보이는 걸 확인한 뒤 GitHub에 주소를 적었습니다. 인증서가 바로 나왔고 Check again도 누를 필요가 없었습니다.

다만 6편에서 "GitHub 먼저"라고 한 데는 이유가 있습니다. DNS만 GitHub를 가리키고 GitHub에 주인이 없는 동안에는 남이 그 주소를 자기 사이트에 가져다 쓸 틈이 생깁니다. DNS를 먼저 넣는다면 **확인하고 GitHub에 적기까지 몇 분 안에** 끝내세요.

## 체크리스트

- [ ] 인증서 오류가 떠도 Remove → Save를 연달아 누르지 않았는지
- [ ] DNS(A 4개, www CNAME)가 맞는지 먼저 확인했는지
- [ ] 지운 뒤 1~2분, 원래 주소로 다시 빌드될 때까지 기다렸는지
- [ ] 다시 넣은 뒤 10~15분 손대지 않았는지
- [ ] `3 of 3 Certificate Active`를 보고 Enforce HTTPS를 켰는지
- [ ] `https://`, `www`, `http://` 세 주소를 확인했는지

## 정리

| 항목 | 결과 |
|---|---|
| 막혀 있던 시간 | 약 14시간 |
| 해결에 걸린 시간 | 11분 |
| 비용 | 0원 (인증서는 GitHub가 무료로 발급·갱신) |
| 원인 | DNS가 퍼지기 전 등록 + 지웠다 넣었다 다섯 번 |
| 배운 것 | 버튼을 많이 누를수록 늦어진다. 한 번 넣고 기다린다 |

다음 실전편에서는 이 회사가 원래 쓰던 **도메인 포워딩**을 끄고 DNS로 정식 연결한 과정을 적습니다. 홈페이지를 처음부터 만드는 과정은 전자책 [「홈페이지 월세 탈출」](/books)에 묶어 두었습니다.
