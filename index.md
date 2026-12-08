---
layout: home
title: 작은 사업체의 업무 시스템과 0원 홈페이지
hero:
  name: 봄날웍스
  text: 작게 만들고,<br>숫자 그대로 적습니다.
  tagline: 직접 하실 분께는 과정을 담은 책을, 맡기실 분께는 묵묵한 손을 내어 드립니다.
  actions:
    - theme: brand
      text: 직접 해 보기 · 책
      link: /books
    - theme: alt
      text: 맡기기 · 손
      link: /work
---

<!-- 브랜드 기준: bomnal/brand/BRAND.md - 첫 화면은 "직접 할까(책), 맡길까(손)" 두 갈래 -->
<!-- 첫 화면 그림(봄날의 작업실)은 theme/index.ts 의 home-hero-after 슬롯 → HeroScene.vue → public/scene/ (원본 brand/hero-scene). 2026-12-05 로고 곰 그림에서 바꿈. 접는 기준: 2027-01-04까지 책·맡기기 유입이 늘지 않거나 휴대폰에서 느리면 image 를 되돌린다 -->

<section id="what" class="home-section">

## 어떻게 도와드릴까요

<p class="lead">직접 해 보실지, 맡기실지 고르시면 됩니다.</p>

<div class="paths">
  <div class="path">
    <span class="path-tag">책 · 직접 하실 분</span>
    <h3>0원부터 따라 하는 과정 기록</h3>
    <p>제가 직접 해 본 순서를 걸린 시간·든 비용·막힌 곳까지 그대로 적었습니다.</p>
    <ul>
      <li>홈페이지 빌더 1년 <span class="big-num">19만 원 → 0원</span>, 1~7장 실습 3시간 안쪽</li>
      <li>코드 한 줄 안 쓰고 AI 채팅과 GitHub 화면만으로</li>
      <li>어르신 색칠공부 도안처럼 바로 인쇄해 쓰는 자료도</li>
    </ul>
    <a class="path-go" href="/books">책 보기</a>
  </div>
  <div class="path alt">
    <span class="path-tag">손 · 맡기실 분</span>
    <h3>호스팅 유지비 0원 홈페이지와 업무 시스템</h3>
    <p>소개 홈페이지는 호스팅 유지비 0원으로, 수발주·정산 같은 업무는 안정적인 웹 시스템으로 만듭니다.</p>
    <ul>
      <li>0원 세팅 <span class="big-num">15만 원</span> · 신규 <span class="big-num">30만 원</span> · 기업 리뉴얼 <span class="big-num">50만 원</span> (VAT 별도 · 도메인 신청비 포함, 보유 시 2만 원 차감)</li>
      <li>상시 서버·DB 업무 시스템은 별도 협의 (클라우드·서버 고객 실비)</li>
      <li>검수용 주소에서 직접 확인하고, 오픈 뒤 한 달 하자보수</li>
    </ul>
    <a class="path-go" href="/work">가격과 맡기는 방법 보기</a>
  </div>
</div>

<div class="home-hub">
  <div class="hub-item">
    <span class="svc-tag">도구 · 무료</span>
    <strong>무료 SEO · 검색등록 진단</strong>
    <p>주소만 넣으면 12가지 SEO 점검과 JSON-LD 생성</p>
    <a class="card-go" href="https://seo.bomnalworks.com/">진단 열기 →</a>
  </div>
  <div class="hub-item">
    <span class="svc-tag">앱 · 무료</span>
    <strong>봄날 메모 · ClaudePet</strong>
    <p>회원가입 없이 PC에서 바로 쓰는 작은 도구</p>
    <a class="card-go" href="/app">앱 보기 →</a>
  </div>
  <div class="hub-item">
    <span class="svc-tag">놀이 · 무료</span>
    <strong>봄날 운세 오락실</strong>
    <p>2027 토정비결과 추억의 게임 · 서버 전송 없음</p>
    <a class="card-go" href="https://play.bomnalworks.com/">놀러 가기 →</a>
  </div>
  <div class="hub-item hub-all">
    <span class="svc-tag">모아보기</span>
    <strong>전체 한눈에 보기</strong>
    <p>책·외주·도구·앱·놀이까지 한곳에</p>
    <a class="card-go" href="/services">전체 보기 →</a>
  </div>
</div>

</section>

<section class="home-section">

## 최근 기록

<p class="lead">0원에서 시작한 기록입니다. 안 된 시도도 안 됐다고 적습니다.</p>

<PostList :limit="3" />

</section>

<section id="contact" class="home-section">

## 문의

<div class="home-contact contact-bar">
  <div>
    <p>원하시는 작업이나 궁금한 점을 남겨 주세요. 평일 저녁과 주말에 답장드립니다.</p>
    <p class="contact-tip">메일 직접 발송: <a href="mailto:contact@bomnalworks.com?subject=%5B%EB%B4%84%EB%82%A0%EC%9B%8D%EC%8A%A4%20%EB%AC%B8%EC%9D%98%5D%20">contact@bomnalworks.com</a></p>
  </div>
  <button type="button" class="price-cta primary" data-plan="기타 문의">상담 문의하기</button>
</div>

</section>
