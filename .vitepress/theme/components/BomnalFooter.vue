<script setup lang="ts">
// 사이트 공통 푸터 (2026-12-12 홈페이지 3안 시안 모양). 예전 themeConfig.footer 를 대신한다.
// SNS 주소는 config.mts 의 JSON-LD sameAs 와 같아야 한다.
</script>

<template>
  <footer class="bm-footer">
    <div class="bm-footer-wrap">
      <div class="bm-footer-in">
        <div>
          <a class="bm-footer-brand" href="/" title="봄날웍스 메인으로 이동">
            <img src="/logo/plane.svg" alt="봄날웍스 종이비행기 로고" width="52" height="52" loading="lazy" />
            <span class="wordmark">BOMNALWORKS<small>봄날웍스 · 작은 걸 계속 만드는 곳</small></span>
          </a>
          <div class="bm-sns">
            <a href="https://www.threads.com/@bomnalworks" target="_blank" rel="noopener">Threads @bomnalworks</a>
            <a href="https://www.instagram.com/bomnalworks/" target="_blank" rel="noopener">Instagram @bomnalworks</a>
            <a href="https://www.facebook.com/profile.php?id=61596834332851" target="_blank" rel="noopener">Facebook 봄날웍스</a>
          </div>
        </div>
        <div class="bm-footer-meta">
          작게 만들고, 숫자 그대로 적습니다.<br />
          문의 · <a href="mailto:contact@bomnalworks.com">contact@bomnalworks.com</a><br />
          <a href="/services">한눈에 보기</a> · <a href="https://seo.bomnalworks.com/">무료 SEO 진단</a> · <a href="https://play.bomnalworks.com/">봄날 운세 오락실</a> · <a href="/privacy">개인정보처리방침</a>
        </div>
      </div>
      <div class="bm-footer-bottom">
        <span>봄날의곰 (Bomnal Works)</span>
        <span>사업자등록번호 264-01-02496</span>
        <span>© 2026 BOMNALWORKS</span>
      </div>
    </div>
  </footer>
</template>

<style>
.bm-footer { --f-bg: #F3E7CB; --f-paper: #FFFDF4; --f-ink: #2C2015; --f-soft: #6E5C49; --f-line: #E2D3B4; --f-coral: #DE5B33;
  background: var(--f-bg); color: var(--f-ink); border-top: 1px solid var(--f-line); word-break: keep-all;
  padding: 56px 0 calc(40px + env(safe-area-inset-bottom, 0px)); }
.dark .bm-footer { --f-bg: #191613; --f-paper: #28221d; --f-ink: #ede6da; --f-soft: #b5a99a; --f-line: #3a322b; }
.bm-footer-wrap { max-width: 1180px; margin: 0 auto; padding: 0 clamp(20px, 5vw, 48px); }
.bm-footer-in { display: flex; gap: 28px; flex-wrap: wrap; align-items: flex-start; }
.bm-footer-brand { display: flex; align-items: center; gap: 12px; text-decoration: none; color: inherit; }
.bm-footer-brand img { width: 52px; height: 52px; background: var(--f-paper); border: 1px solid var(--f-line); border-radius: 14px; padding: 7px; }
.bm-footer-brand .wordmark { font-weight: 800; letter-spacing: .14em; font-size: 16px; line-height: 1.3; }
.bm-footer-brand .wordmark small { display: block; font-weight: 500; letter-spacing: 0; font-size: 13px; color: var(--f-soft); }
.bm-sns { display: flex; gap: 8px; margin-top: 16px; flex-wrap: wrap; }
.bm-sns a { text-decoration: none; color: var(--f-ink); border: 1px solid color-mix(in srgb, var(--f-ink) 32%, transparent); border-radius: 999px;
  padding: 8px 16px; font-size: 14px; font-weight: 600; min-height: 40px; display: inline-flex; align-items: center; }
.bm-sns a:hover { background: var(--f-coral); border-color: var(--f-coral); color: #FFF8EC; }
.bm-footer-meta { margin-left: auto; font-size: 14.5px; line-height: 1.9; color: var(--f-soft); }
.bm-footer-meta a { color: var(--f-ink); text-decoration: underline; text-underline-offset: 3px; }
.bm-footer-bottom { margin-top: 38px; padding-top: 20px; border-top: 1px solid var(--f-line); display: flex; gap: 8px 22px; flex-wrap: wrap; font-size: 13.5px; color: var(--f-soft); }
@media (max-width: 640px) { .bm-footer-meta { margin-left: 0; } }
</style>
