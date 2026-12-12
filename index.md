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
      <li>0원 세팅 <span class="big-num">15만 원</span> · 신규 <span class="big-num">30만 원</span> · 기업 리뉴얼 <span class="big-num">50만 원</span> (VAT 별도 · 0원 세팅은 도메인 별도, 신규·기업은 도메인 신청비 포함·보유 시 2만 원 차감)</li>
      <li>상시 서버·DB 업무 시스템은 별도 협의 (클라우드·서버 고객 실비)</li>
      <li>검수용 주소에서 직접 확인하고, 오픈 뒤 한 달 하자보수</li>
    </ul>
    <a class="path-go" href="/work">가격과 맡기는 방법 보기</a>
  </div>
</div>

<!-- 대표 책 1권 띠. 가격은 넣지 않는다(정가 전환 때 고칠 곳을 /books 한 곳으로). _pipeline/06-홈페이지-전자책-판매-보완.md 2단계 -->
<div class="home-book">
  <img src="/images/books/homepage-rent-escape-280.jpg" alt="전자책 홈페이지 월세 탈출 표지" width="72" height="102" loading="lazy" decoding="async">
  <div class="hb-text">
    <span class="svc-tag">대표 책</span>
    <strong>홈페이지 월세 탈출</strong>
    <p>홈페이지 빌더 1년 19만 원을 0원으로. 내지 4장과 맛보기 PDF 14쪽을 먼저 보실 수 있습니다.</p>
  </div>
  <p class="buy-links"><a href="/books">미리보기 · 구매</a></p>
</div>

</section>

<section class="home-section">

## 최근 기록

<p class="lead">0원에서 시작한 기록입니다. 안 된 시도도 안 됐다고 적습니다.</p>

<PostList :limit="3" />

<!-- 무료 도구 4칸 허브는 첫 화면 타깃을 흐려 한 줄 띠로 줄여 여기로 옮겼다(2026-12-11). 전체 목록은 /services -->
<div class="home-play">
  <p>무료로 써 보기: <a href="https://seo.bomnalworks.com/">SEO 진단</a> · <a href="/app">봄날 메모</a> · <a href="https://play.bomnalworks.com/">운세 오락실</a> · <a href="/services">전체 보기</a></p>
</div>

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
