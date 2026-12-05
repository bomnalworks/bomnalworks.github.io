<script setup lang="ts">
// 첫 화면 그림 "봄날의 작업실" — 원본은 bomnal/brand/hero-scene (npm run site 로 public/scene/ 에 빌드)
// 그림 안의 창·오락기·나눔함은 /books · /work · play. · /app 으로 이 페이지를 옮긴다.
</script>

<template>
  <div class="hero-scene">
    <iframe src="/scene/" title="봄날의 작업실 — 누르면 책·맡기기·놀이·무료 앱으로 가는 움직이는 그림" loading="eager"></iframe>
  </div>
</template>

<style scoped>
.hero-scene {
  max-width: 1152px;
  margin: 8px auto 0;
  padding: 0 24px;
}
iframe {
  display: block;
  width: 100%;
  aspect-ratio: 2 / 1;
  border: 0;
  border-radius: 18px;
  background: var(--bomnal-paper, #FFFDF8);
  box-shadow: 0 0 0 1px rgba(81, 66, 56, .10), 0 18px 50px -18px rgba(81, 66, 56, .35);
}
@media (min-width: 640px) { .hero-scene { padding: 0 48px; } }
@media (min-width: 960px) { .hero-scene { padding: 0 64px; } }
@media (max-width: 639px) { iframe { aspect-ratio: 3 / 2; border-radius: 14px; } }
</style>
