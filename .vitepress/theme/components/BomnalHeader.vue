<script setup lang="ts">
import { computed } from 'vue'
import { useData, useRoute } from 'vitepress'

const { isDark } = useData()
const route = useRoute()

const sub = computed(() => {
  const p = route.path
  if (p.startsWith('/work')) return { label: '· 손', href: '/work' }
  if (p.startsWith('/books')) return { label: '· 책', href: '/books' }
  if (p.startsWith('/app')) return { label: '· 앱', href: '/app' }
  if (p.startsWith('/services')) return { label: '· 한눈에 보기', href: '/services' }
  if (p.startsWith('/blog')) return { label: '· 기록', href: '/blog/' }
  if (p.startsWith('/privacy')) return { label: '· 개인정보처리방침', href: '/privacy' }
  return null
})

function isActive(prefix: string) {
  return route.path.startsWith(prefix)
}

function toggleTheme() {
  isDark.value = !isDark.value
}
</script>

<template>
  <header class="bm-header">
    <div class="bm-header-inner">
      <div class="bm-brand-wrap">
        <a class="bm-brand" href="/" title="봄날웍스 메인으로 이동">
          <img class="only-light" src="/logo/symbol.svg" alt="" width="30" height="30" />
          <img class="only-dark" src="/logo/symbol-ivory.svg" alt="" width="30" height="30" />
          <span>봄날웍스</span>
        </a>
        <a v-if="sub" class="bm-brand-sub" :href="sub.href">{{ sub.label }}</a>
      </div>

      <nav class="bm-nav" aria-label="봄날웍스 메뉴">
        <a href="/work" :class="{ on: isActive('/work') }">손</a>
        <a href="/books" :class="{ on: isActive('/books') }">책</a>
        <a href="/app" :class="{ on: isActive('/app') }">앱</a>
        <a href="https://seo.bomnalworks.com/">도구</a>
        <a href="https://play.bomnalworks.com/">놀이</a>
        <a href="/blog/" :class="{ on: isActive('/blog') }">기록</a>
        <button type="button" class="bm-theme-btn" aria-label="화면 밝기 전환" @click="toggleTheme">
          {{ isDark ? '밝게' : '어둡게' }}
        </button>
      </nav>
    </div>
  </header>
</template>
