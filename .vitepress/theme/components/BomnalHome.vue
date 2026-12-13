<script setup lang="ts">
// 첫 화면 (2026-12-12 "봄날웍스 홈페이지 3안" 시안으로 리뉴얼)
// 숫자·가격은 /work · /books 와 같아야 한다. 고칠 때 grep -rn "10,000\|12,900\|특가\|얼리버드" 로 같이 찾는다.
// 전자책 특가는 12/31 까지. 1/1 부터는 SALE_END 가 지나 정가 12,900원만 자동으로 보인다(매일 07:00 예약 빌드 + 방문자 브라우저).
import { ref, onMounted, onBeforeUnmount } from 'vue'
import PostList from './PostList.vue'

const SALE_END = new Date('2026-12-31T23:59:59+09:00').getTime()
const BOOK_PRICE_SALE = '10,000원'
const BOOK_PRICE_LIST = '12,900원'

const onSale = ref(Date.now() <= SALE_END)
const dday = ref('')

function refreshSale() {
  const now = Date.now()
  onSale.value = now <= SALE_END
  const days = Math.ceil((SALE_END - now) / 86400000)
  dday.value = days > 1 ? `D-${days - 1}` : days === 1 ? 'D-Day' : ''
}
refreshSale()

// No.04 만든 것들: 카드가 처음 화면에 들어올 때 한 번만 살짝 떠오른다 (emilkowalski/skills animate·choreograph 원칙).
// - 처음 열었을 때 이미 보이는 카드는 건드리지 않는다(보이던 게 사라졌다 나타나지 않게).
// - 같은 순간에 들어온 카드끼리만 시차를 주고, 간격은 점점 줄인다(0·90·160·210ms).
// - 움직임 줄이기 설정이면 CSS 가 위치 이동 없이 흐려졌다 보이기만 한다.
const worksEl = ref<HTMLElement | null>(null)
const REVEAL_DELAYS = [0, 90, 160, 210]
let revealIO: IntersectionObserver | null = null
let demoIO: IntersectionObserver | null = null

// 휴대폰처럼 마우스가 없는 화면은 hover 미리보기를 못 본다. 카드가 화면에 충분히 들어오면
// 그 미리보기(비누 갤러리, 색칠 두 번째 장, PPT 펼치기)를 한 번만 저절로 보여 주고 제자리로 돌아온다.
function setupTouchDemo() {
  const root = worksEl.value
  if (!root || typeof IntersectionObserver === 'undefined') return
  if (!window.matchMedia('(hover: none)').matches) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  demoIO = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue
      e.target.classList.add('is-demo')
      demoIO?.unobserve(e.target)
    }
  }, { threshold: 0.6 })
  root.querySelectorAll('.work-card').forEach((el) => demoIO!.observe(el))
}

function setupReveal() {
  const root = worksEl.value
  if (!root || typeof IntersectionObserver === 'undefined') return
  const below = Array.from(root.querySelectorAll<HTMLElement>('.work-card'))
    .filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.9)
  if (!below.length) return
  below.forEach((el) => el.classList.add('is-waiting'))
  revealIO = new IntersectionObserver((entries) => {
    let i = 0
    for (const e of entries) {
      if (!e.isIntersecting) continue
      const el = e.target as HTMLElement
      el.style.animationDelay = `${REVEAL_DELAYS[Math.min(i++, REVEAL_DELAYS.length - 1)]}ms`
      el.classList.remove('is-waiting')
      el.classList.add('is-in')
      revealIO?.unobserve(el)
    }
  }, { rootMargin: '0px 0px -10% 0px' })
  below.forEach((el) => revealIO!.observe(el))
}

onMounted(() => {
  refreshSale()
  setupReveal()
  setupTouchDemo()
})
onBeforeUnmount(() => {
  revealIO?.disconnect()
  demoIO?.disconnect()
})
</script>

<template>
  <div class="bw-home">
    <!-- HERO -->
    <div class="hero">
      <div class="orbits" aria-hidden="true">
        <svg viewBox="0 0 900 900" fill="none">
          <circle cx="450" cy="450" r="140" stroke="#F6ECD4" stroke-opacity=".38" stroke-width="1.5" />
          <circle cx="450" cy="450" r="230" stroke="#F6ECD4" stroke-opacity=".38" stroke-width="1.5" />
          <circle cx="450" cy="450" r="320" stroke="#F6ECD4" stroke-opacity=".38" stroke-width="1.5" />
          <circle cx="450" cy="450" r="410" stroke="#F6ECD4" stroke-opacity=".38" stroke-width="1.5" stroke-dasharray="3 9" />
          <defs><clipPath id="bw-jup"><circle cx="450" cy="130" r="24" /></clipPath></defs>
          <g class="orb" style="animation-duration:48s;animation-delay:-0.0s">
            <circle cx="450" cy="310" r="7" fill="#F1D9A4" />
            <circle cx="450" cy="310" r="11" stroke="#F1D9A4" stroke-opacity=".45" stroke-width="1" />
          </g>
          <g class="orb" style="animation-duration:48s;animation-delay:-20.0s">
            <circle cx="450" cy="310" r="4" fill="#E79A28" />
          </g>
          <g class="orb" style="animation-duration:48s;animation-delay:-33.3s">
            <circle cx="450" cy="310" r="3.5" fill="#F6ECD4" />
          </g>
          <g class="orb" style="animation-duration:110s;animation-delay:-0.0s">
            <circle cx="450" cy="220" r="13" fill="#DE5B33" />
            <circle cx="450" cy="220" r="22" stroke="#DE5B33" stroke-width="1.5" />
          </g>
          <g class="orb" style="animation-duration:110s;animation-delay:-39.7s">
            <circle cx="450" cy="220" r="9" fill="#3E86C6" />
            <path d="M444 216q3-3 6-1t2 4-4 3-4-2z M451 222q3-1 4 1t-1 4-3-1z" fill="#6DBA72" />
            <circle cx="462" cy="214" r="2.5" fill="#D8D2C4" />
          </g>
          <g class="orb" style="animation-duration:110s;animation-delay:-71.8s">
            <circle cx="450" cy="220" r="5" fill="#E79A28" />
          </g>
          <g class="orb orb-rev" style="animation-duration:170s;animation-delay:-0.0s">
            <circle cx="450" cy="130" r="24" fill="#E2A762" />
            <g clip-path="url(#bw-jup)"><rect x="420" y="115" width="60" height="5" fill="#B9763A" /><rect x="420" y="126" width="60" height="3" fill="#F3D7A8" /><rect x="420" y="133" width="60" height="6" fill="#B9763A" /><rect x="420" y="143" width="60" height="3" fill="#C98A4B" /></g>
            <ellipse cx="458" cy="136" rx="5" ry="3" fill="#C2562F" />
          </g>
          <g class="orb orb-rev" style="animation-duration:170s;animation-delay:-56.7s">
            <circle cx="450" cy="130" r="7" fill="#F6ECD4" />
          </g>
          <g class="orb orb-rev" style="animation-duration:170s;animation-delay:-103.9s">
            <circle cx="450" cy="130" r="5" fill="#DE5B33" />
          </g>
          <g class="orb" style="animation-duration:260s;animation-delay:-28.9s">
            <ellipse cx="450" cy="40" rx="30" ry="8" stroke="#F1DDB0" stroke-width="3" transform="rotate(-18 450 40)" />
            <circle cx="450" cy="40" r="15" fill="#E9C98A" />
            <path d="M421.5 49.5a30 8 -18 0 0 57-18.7" stroke="#F1DDB0" stroke-width="3" />
          </g>
          <g class="orb" style="animation-duration:260s;animation-delay:-115.6s">
            <circle cx="450" cy="40" r="5" fill="#E79A28" />
          </g>
          <g class="orb" style="animation-duration:260s;animation-delay:-202.2s">
            <circle cx="450" cy="40" r="3" fill="#F6ECD4" />
          </g>
          <circle cx="450" cy="450" r="5" fill="#F6ECD4" />
        </svg>
      </div>
      <img class="hero-plane" src="/logo/plane.svg" alt="" aria-hidden="true" width="210" height="210" />
      <div class="wrap hero-in">
        <p class="issue">BOMNALWORKS · ORBITAL EDITION</p>
        <h1>작은 걸<br />계속 <span class="accent">만드는</span> 곳</h1>
        <p class="tagline"><span class="dot"></span>작은 사업체의 업무 시스템과 0원 홈페이지</p>
        <p class="sub">봄날웍스는 혼자서 도구를 만들고, 고치고, 또 만듭니다. 무료로 열어 둔 것부터 천천히 둘러보세요.</p>
      </div>
    </div>

    <!-- No.01 지금 열려 있는 것 -->
    <section class="entries" id="entries">
      <div class="wrap">
        <div class="sec-head">
          <span class="no">No. 01</span>
          <h2>지금 열려 있는 것</h2>
          <p>세 개의 궤도가 지금 돌고 있습니다. 가입 없이, 무료로 시작할 수 있는 것부터.</p>
        </div>
        <div class="entry-grid">
          <article class="entry">
            <div class="icon icon-coral" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /><path d="M7.5 10.5h6M10.5 7.5v6" /></svg>
            </div>
            <p class="kind">FREE · SEO CHECK</p>
            <h3>무료 SEO 진단</h3>
            <p class="desc">내 홈페이지가 검색에 잘 보이는지, 주소 하나만 넣으면 바로 알려드립니다.</p>
            <ul>
              <li>12가지 항목 자동 점검</li>
              <li>가입 없음 · 완전 무료</li>
              <li>seo.bomnalworks.com</li>
            </ul>
            <div class="foot">
              <a class="btn btn-coral btn-block" href="https://seo.bomnalworks.com/">무료로 진단받기</a>
            </div>
          </article>

          <article class="entry">
            <div class="icon icon-amber" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="19" height="12" rx="6" /><path d="M7.5 10.5v3M6 12h3" /><circle cx="15.8" cy="10.8" r=".4" fill="currentColor" /><circle cx="18" cy="13.2" r=".4" fill="currentColor" /></svg>
            </div>
            <p class="kind">PLAY · ARCADE</p>
            <h3>봄날 오락실</h3>
            <p class="desc">심심할 때 들르는 작은 놀이터. 새해 운세부터 가볍게 시작해 보세요.</p>
            <ul>
              <li>2027 토정비결</li>
              <li>설치 없이 브라우저에서 바로</li>
              <li>play.bomnalworks.com</li>
            </ul>
            <div class="foot">
              <a class="btn btn-ink btn-block" href="https://play.bomnalworks.com/">오락실 가기</a>
            </div>
          </article>

          <article class="entry">
            <div class="icon icon-green" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3.5h12A2.5 2.5 0 0 1 19.5 6v14.5H7.5A2.5 2.5 0 0 1 5 18z" /><path d="M5 18a2.5 2.5 0 0 1 2.5-2.5h12" /><path d="M9 8h6" /></svg>
            </div>
            <p class="kind">EBOOK · PDF 89쪽</p>
            <h3>전자책 「홈페이지 월세 탈출」</h3>
            <p class="desc">매달 나가는 홈페이지 월세, 끊는 법을 정리했습니다. 직접 해본 순서 그대로.</p>
            <div class="price-row">
              <template v-if="onSale">
                <span class="price-now">{{ BOOK_PRICE_SALE }}</span>
                <span class="price-was">정가 {{ BOOK_PRICE_LIST }}</span>
                <span class="price-off">특가</span>
              </template>
              <span v-else class="price-now">{{ BOOK_PRICE_LIST }}</span>
            </div>
            <p v-if="onSale" class="deadline">특가 마감 <b>12월 31일</b><template v-if="dday"> · <b>{{ dday }}</b></template></p>
            <p v-else class="deadline">맛보기 PDF 14쪽은 무료로 먼저 보실 수 있습니다.</p>
            <div class="foot">
              <a class="btn btn-coral btn-block" href="https://bomnalworks.crekit.io/l/deals/2yoq0rjq" target="_blank" rel="noopener">크레킷에서 바로 구매</a>
              <p class="sub-links">
                다른 구매처 ·
                <a href="https://kmong.com/gig/876729" target="_blank" rel="noopener">크몽</a> ·
                <a href="https://www.latpeed.com/products/-Kr4-" target="_blank" rel="noopener">래피드</a> ·
                <a href="/books">미리보기</a>
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- No.02 이렇게 이어집니다 -->
    <section class="showcase" id="flow">
      <svg class="orbits-dark" viewBox="0 0 720 720" fill="none" aria-hidden="true">
        <circle cx="360" cy="360" r="150" stroke="#F6ECD4" stroke-width="1.2" />
        <circle cx="360" cy="360" r="240" stroke="#F6ECD4" stroke-width="1.2" />
        <circle cx="360" cy="360" r="330" stroke="#F6ECD4" stroke-width="1.2" stroke-dasharray="3 9" />
        <circle cx="360" cy="120" r="9" fill="#E79A28" />
        <circle cx="690" cy="360" r="6" fill="#DE5B33" />
      </svg>
      <div class="wrap">
        <div class="sec-head">
          <span class="no">No. 02</span>
          <h2>이렇게 이어집니다</h2>
          <p>공짜로 확인하고, 책으로 배우고, 필요하면 맡기세요. 세 단계가 한 궤도 위에 있습니다.</p>
        </div>
        <div class="capsules">
          <a class="capsule" href="https://seo.bomnalworks.com/">
            <p class="step">STEP 01</p>
            <div class="cdot cdot-1" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>
            </div>
            <h3>무료 진단</h3>
            <p>SEO 진단으로 내 홈페이지 상태부터 확인합니다.</p>
            <p class="cprice">0원<small>가입 없음</small></p>
            <span class="flow-arrow" aria-hidden="true">→</span>
          </a>
          <a class="capsule" href="/books">
            <p class="step">STEP 02</p>
            <div class="cdot cdot-2" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3.5h12A2.5 2.5 0 0 1 19.5 6v14.5H7.5A2.5 2.5 0 0 1 5 18z" /><path d="M5 18a2.5 2.5 0 0 1 2.5-2.5h12" /></svg>
            </div>
            <h3>전자책</h3>
            <p>「홈페이지 월세 탈출」로 직접 옮기는 법을 익힙니다.</p>
            <p v-if="onSale" class="cprice">{{ BOOK_PRICE_SALE }}<small>PDF 89쪽 · 12월 31일 특가 마감</small></p>
            <p v-else class="cprice">{{ BOOK_PRICE_LIST }}<small>PDF 89쪽 · 맛보기 14쪽 무료</small></p>
            <span class="flow-arrow" aria-hidden="true">→</span>
          </a>
          <a class="capsule" href="#pricing">
            <p class="step">STEP 03</p>
            <div class="cdot cdot-3" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3 10.2 13.8" /><path d="M21 3 14.5 21l-4.3-7.2L3 9.5z" /></svg>
            </div>
            <h3>외주 문의</h3>
            <p>직접 하기 어려우면, 봄날웍스가 대신 만들어 드립니다.</p>
            <p class="cprice">15만 원~<small>얼리버드 선착순 55자리 · 아래 가격표</small></p>
          </a>
        </div>
      </div>
    </section>

    <!-- No.03 실험실 보관함 -->
    <section class="lab" id="lab">
      <div class="wrap">
        <div class="sec-head">
          <span class="no">No. 03</span>
          <h2>실험실 보관함</h2>
          <p>아직 궤도를 도는 중인 것들. 만들고, 실험하고, 가끔 접습니다.</p>
        </div>
        <div class="index-list">
          <div class="index-row">
            <span class="idx">i.</span>
            <a class="name" href="/app">봄날 메모</a>
            <span class="status status-on">무료 공개</span>
            <span class="one">바탕화면에 붙여 두는 스티커 메모. 윈도우와 리눅스 민트에서 씁니다.</span>
          </div>
          <div class="index-row">
            <span class="idx">ii.</span>
            <a class="name" href="/app#claudepet">ClaudePet</a>
            <span class="status status-on">무료 공개</span>
            <span class="one">Claude·Gemini 사용량을 바탕화면에서 보여 주는 윈도우 데스크톱 펫.</span>
          </div>
          <div class="index-row">
            <span class="idx">iii.</span>
            <a class="name" href="https://bomnal-lab.github.io/" target="_blank" rel="noopener">봄날비누공방</a>
            <span class="status status-ex">실습 예시</span>
            <span class="one">전자책 실습대로 만든 견본 홈페이지. 책을 따라 하면 이런 사이트가 나옵니다.</span>
          </div>
          <div class="index-row">
            <span class="idx">iv.</span>
            <a class="name" href="/services">업종별 0원 홈페이지 템플릿</a>
            <span class="status status-soon">준비 중</span>
            <span class="one">동네 가게·공방·소규모 회사용 정적 템플릿 5종을 다듬고 있습니다.</span>
          </div>
        </div>
      </div>
    </section>

    <!-- No.04 만든 것들: 실제 사례 + 견본. 비누공방 사이트 자체는 전자책 실습용이라 손대지 않고 그림·링크로만 소개한다. -->
    <section class="works" id="works" ref="worksEl">
      <div class="wrap">
        <div class="sec-head">
          <span class="no">No. 04</span>
          <h2>만든 것들</h2>
          <p>실제로 맡아 만든 홈페이지와, 책·도안·PPT로 만든 견본입니다. 눌러서 직접 보세요.</p>
        </div>
        <div class="work-grid">
          <a class="work-card" href="/work#portfolio">
            <div class="frame frame-eco">
              <img src="/images/home/ecofreenet.jpg" alt="(주)에코프리넷 홈페이지 첫 화면" width="800" height="555" loading="lazy" decoding="async" />
            </div>
            <div class="wbody">
              <p class="wkind"><span class="wtag wtag-real">실제 사례</span>홈페이지 이전·리뉴얼</p>
              <h3>(주)에코프리넷</h3>
              <p class="wdesc">2015년부터 쓰던 워드프레스 홈페이지를 새로 만들어 옮기고, 매달 나가던 호스팅비를 0원으로 줄였습니다.</p>
              <span class="wgo">작업 내용 보기 <span class="arr" aria-hidden="true">→</span></span>
            </div>
          </a>

          <a class="work-card" href="https://bomnal-lab.github.io/" target="_blank" rel="noopener">
            <div class="frame frame-soap">
              <img src="/images/home/soap-hero.jpg" alt="봄날비누공방 견본 홈페이지 첫 화면" width="672" height="649" loading="lazy" decoding="async" />
              <img class="img-alt" src="/images/home/soap-gallery.jpg" alt="" aria-hidden="true" width="672" height="649" loading="lazy" decoding="async" />
            </div>
            <div class="wbody">
              <p class="wkind"><span class="wtag wtag-ex">실습 예시</span>전자책 따라 만들기</p>
              <h3>봄날비누공방</h3>
              <p class="wdesc">전자책 「홈페이지 월세 탈출」 실습대로 만든 견본 홈페이지입니다. 책을 따라 하면 이런 사이트가 나옵니다.</p>
              <span class="wgo">견본 사이트 열기 <span class="arr" aria-hidden="true">↗</span></span>
            </div>
          </a>

          <a class="work-card" href="/books">
            <div class="frame frame-color">
              <img src="/images/home/coloring-1.jpg" alt="어르신 색칠공부 도안 미리보기: 사과, 찻주전자, 해바라기, 고양이 등 10장" width="800" height="416" loading="lazy" decoding="async" />
              <!-- 잘려서 안 보이는 그림은 브라우저가 지연 로딩을 미루므로, 이 한 장만 낮은 우선순위로 바로 받는다 -->
              <img class="img-alt" src="/images/home/coloring-2.jpg" alt="" aria-hidden="true" width="800" height="416" fetchpriority="low" decoding="async" />
            </div>
            <div class="wbody">
              <p class="wkind"><span class="wtag wtag-own">직접 출간</span>그림 도안 · 종이책</p>
              <h3>어르신 색칠공부 그림책</h3>
              <p class="wdesc">큰 그림, 굵은 선의 A4 도안 30장입니다. 미국 아마존에서는 종이책 1·2권으로도 팝니다.</p>
              <span class="wgo">도안 보러 가기 <span class="arr" aria-hidden="true">→</span></span>
            </div>
          </a>

          <a class="work-card" href="/work#ppt">
            <div class="frame frame-ppt" aria-hidden="true">
              <img class="deck deck-l" src="/images/home/ppt-2-promo.jpg" alt="" width="560" height="315" loading="lazy" decoding="async" />
              <img class="deck deck-r" src="/images/home/ppt-4-company.jpg" alt="" width="560" height="315" loading="lazy" decoding="async" />
              <img class="deck deck-c" src="/images/home/ppt-1-proposal.jpg" alt="" width="560" height="315" loading="lazy" decoding="async" />
            </div>
            <div class="wbody">
              <p class="wkind"><span class="wtag wtag-own">견본</span>제안서·발표 자료</p>
              <h3>용도별 PPT 템플릿 5종</h3>
              <p class="wdesc">제안서, 홍보, 제품 소개, 회사 소개, 운영 리포트. 용도마다 구성과 디자인을 달리 만들었습니다.</p>
              <span class="wgo">5종 모두 보기 <span class="arr" aria-hidden="true">→</span></span>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- No.05 외주 가격 (/work 와 같은 숫자) -->
    <section class="pricing" id="pricing">
      <div class="wrap">
        <div class="sec-head">
          <span class="no">No. 05</span>
          <h2>외주 가격</h2>
          <p>가격을 먼저 공개합니다. 범위를 글로 정하고, 정한 만큼만 만듭니다.</p>
        </div>
        <a class="early" href="/work#early-bird">
          <span class="early-tag">얼리버드</span>
          <span class="early-text"><b>0원 홈페이지 세팅 선착순 55자리.</b> 첫 1명 무료부터 단계마다 할인이 10%씩 줄어듭니다. <b>지금 신청 0명</b>, 무료 자리부터 남아 있습니다.</span>
          <span class="early-go" aria-hidden="true">→</span>
        </a>
        <div class="price-table">
          <div class="price-row-item">
            <span class="pname">0원 홈페이지 세팅</span>
            <span class="pprice">15만 <small>원</small></span>
            <span class="pdesc">AI로 뽑아 둔 시안이나 HTML 파일을 실제 홈페이지로 올려 드립니다. 제작비만 받고 도메인은 별도, 갖고 계신 도메인을 그대로 연결합니다.</span>
          </div>
          <div class="price-row-item featured">
            <span class="pname">가게·1인 소개 사이트</span>
            <span class="pprice">30만 <small>원</small></span>
            <span class="pdesc">공방·매장·1인 사업자 소개 사이트를 처음부터 만듭니다. 첫 해 도메인 신청비 포함(보유 시 2만 원 차감).</span>
          </div>
          <div class="price-row-item">
            <span class="pname">기업·기존 사이트 이전 및 리뉴얼</span>
            <span class="pprice">50만 <small>원</small></span>
            <span class="pdesc">워드프레스나 오래된 기업 홈페이지를 유지비 0원 구조로 옮기고 다듬습니다. 첫 해 도메인 신청비 포함(보유 시 2만 원 차감).</span>
          </div>
          <div class="price-row-item">
            <span class="pname">상시 서버·DB 업무 시스템</span>
            <span class="pprice pprice-text">별도 협의</span>
            <span class="pdesc">수발주·정산·관리자 화면처럼 서버와 DB가 필요한 작업입니다. 클라우드·서버 비용은 고객 명의 실비.</span>
          </div>
        </div>
        <p class="note">모든 가격 VAT 별도. 할인은 제작비에만 적용되고 도메인 비용(연 1~2만 원대 실비)은 고객님 부담입니다. 다른 분을 소개해 주시면 결제액의 10%를 돌려 드립니다.</p>
        <p class="note">실제 작업 사례: <a href="/work#portfolio">(주)에코프리넷 홈페이지 이전·리뉴얼</a></p>
        <div class="cta-row">
          <button type="button" class="btn btn-ink" data-plan="기타 문의">외주 문의하기</button>
          <a class="btn btn-line" href="/work">가격과 범위 자세히</a>
          <span class="hint">문의 · <a href="mailto:contact@bomnalworks.com">contact@bomnalworks.com</a></span>
        </div>
      </div>
    </section>

    <!-- No.06 최근 기록 -->
    <section class="notes" id="notes">
      <div class="wrap">
        <div class="sec-head">
          <span class="no">No. 06</span>
          <h2>최근 기록</h2>
          <p>0원에서 시작한 기록입니다. 안 된 시도도 안 됐다고 적습니다. <a href="/blog/">전체 보기 →</a></p>
        </div>
        <PostList :limit="3" />
      </div>
    </section>
  </div>
</template>

<style>
.bw-home {
  --cream: #FAF3E2;
  --cream-deep: #F3E7CB;
  --paper: #FFFDF4;
  --ink: #2C2015;
  --ink-soft: #6E5C49;
  --line: #E2D3B4;
  --coral: #DE5B33;
  --coral-deep: #C2491F;
  --amber: #E79A28;
  --amber-soft: #F6C667;
  --terra: #C9714F;
  --green: #1E5B3C;
  --green-deep: #143D28;
  --forest: #17452C;
  --coral-soft: #F0805C;
  --dark: #1D2A20;
  --dark-2: #243527;
  --cream-on-dark: #F6ECD4;
  --muted-on-dark: #A9BBA4;
  --icon-coral-bg: #FBE3D8;
  --icon-amber-bg: #FBEED3;
  --icon-amber-fg: #9A6206;
  --icon-green-bg: #DEEBDD;
  --featured-bg: #FBF0DA;
  --soon-bg: #F6E8C8;
  --soon-fg: #7C5410;
  --serif: 'Noto Serif KR', 'Nanum Myeongjo', serif;
  --sans: var(--vp-font-family-base);
  --mono: 'IBM Plex Mono', ui-monospace, monospace;

  font-family: var(--sans);
  background: var(--cream);
  color: var(--ink);
  line-height: 1.6;
  word-break: keep-all;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}
/* 어두운 화면: 크림 바탕만 같은 갈색 계열로 뒤집는다 (히어로·쇼케이스 초록은 그대로) */
.dark .bw-home {
  --cream: #1e1a16;
  --cream-deep: #28221d;
  --paper: #28221d;
  --ink: #ede6da;
  --ink-soft: #b5a99a;
  --line: #3a322b;
  --icon-coral-bg: rgba(222, 91, 51, .18);
  --icon-amber-bg: rgba(231, 154, 40, .18);
  --icon-amber-fg: #F6C667;
  --icon-green-bg: rgba(169, 187, 164, .18);
  --featured-bg: #322a22;
  --soon-bg: rgba(246, 198, 103, .16);
  --soon-fg: #F6C667;
}
.bw-home *, .bw-home *::before, .bw-home *::after { box-sizing: border-box; }
.bw-home a { color: inherit; }
.bw-home img { display: block; max-width: 100%; }
.bw-home h1, .bw-home h2, .bw-home h3, .bw-home p, .bw-home ul { margin: 0; padding: 0; }
.bw-home .wrap { max-width: 1180px; margin: 0 auto; padding: 0 clamp(20px, 5vw, 48px); }

/* hero */
.bw-home .hero { position: relative; padding: clamp(56px, 9vw, 110px) 0 clamp(64px, 8vw, 96px); overflow: hidden; background: var(--forest); color: var(--cream-on-dark); }
.bw-home .orbits { position: absolute; top: -340px; right: -300px; width: 900px; height: 900px; pointer-events: none; z-index: 0; }
.bw-home .orbits svg { width: 100%; height: 100%; overflow: visible; }
.bw-home .orb { transform-origin: 450px 450px; animation-name: bw-spin; animation-timing-function: linear; animation-iteration-count: infinite; }
.bw-home .orb-rev { animation-name: bw-spin-rev; }
@keyframes bw-spin { to { transform: rotate(360deg); } }
@keyframes bw-spin-rev { to { transform: rotate(-360deg); } }
@media (prefers-reduced-motion: reduce) { .bw-home .orb { animation: none; } }
@media (max-width: 760px) { .bw-home .orbits { top: -420px; right: -430px; width: 760px; height: 760px; } }
.bw-home .hero-in { position: relative; z-index: 1; }
.bw-home .hero .issue { font-family: var(--mono); font-size: 13px; letter-spacing: .08em; color: var(--amber-soft); display: flex; align-items: center; gap: 10px; margin-bottom: 26px; }
.bw-home .hero .issue::before { content: ""; width: 34px; height: 1px; background: var(--amber); }
.bw-home .hero h1 { font-family: var(--serif); font-weight: 900; color: var(--cream-on-dark); font-size: clamp(44px, 8.4vw, 96px); line-height: 1.14; letter-spacing: -.01em; max-width: 12em; border: 0; }
.bw-home .hero h1 .accent { color: var(--coral-soft); }
.bw-home .hero .tagline { margin-top: 28px; font-size: clamp(17px, 2.4vw, 21px); font-weight: 600; color: var(--cream-on-dark); display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.bw-home .hero .tagline .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--amber); flex: none; }
.bw-home .hero .sub { margin-top: 10px; color: var(--muted-on-dark); font-size: 16px; max-width: 34em; }
.bw-home .hero-plane { position: absolute; z-index: 1; width: clamp(120px, 17vw, 210px); height: auto; right: clamp(2%, 9vw, 11%); top: clamp(150px, 24vw, 215px); transform: rotate(4deg);
  filter: drop-shadow(0 0 28px rgba(246, 236, 212, .30)) drop-shadow(0 18px 24px rgba(0, 0, 0, .35)); }
@media (max-width: 760px) { .bw-home .hero-plane { display: none; } }

/* section frame */
.bw-home section { position: relative; }
.bw-home .sec-head { display: flex; align-items: baseline; gap: 18px; margin-bottom: clamp(26px, 4vw, 40px); flex-wrap: wrap; }
.bw-home .sec-head .no { font-family: var(--serif); font-style: italic; font-weight: 600; font-size: 20px; color: var(--coral); }
.bw-home .sec-head h2 { font-family: var(--serif); font-weight: 700; font-size: clamp(28px, 4.4vw, 42px); line-height: 1.25; border: 0; color: inherit; }
.bw-home .sec-head p { margin-left: auto; color: var(--ink-soft); font-size: 15px; max-width: 26em; }
.bw-home .sec-head p a { font-weight: 700; text-decoration: underline; text-underline-offset: 3px; }

/* No.01 entries */
.bw-home .entries { padding: clamp(30px, 5vw, 56px) 0 clamp(56px, 7vw, 88px); }
.bw-home .entry-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
@media (max-width: 900px) { .bw-home .entry-grid { grid-template-columns: 1fr; } }
.bw-home .entry { background: var(--paper); border: 1px solid var(--line); border-radius: 22px; padding: 30px 28px 28px; display: flex; flex-direction: column; position: relative; overflow: hidden; }
.bw-home .entry::after { content: ""; position: absolute; right: -52px; top: -52px; width: 150px; height: 150px; border-radius: 50%; border: 1.5px solid var(--line); pointer-events: none; }
.bw-home .entry::before { content: ""; position: absolute; right: -24px; top: -24px; width: 94px; height: 94px; border-radius: 50%; border: 1.5px solid var(--line); pointer-events: none; }
.bw-home .entry .icon { width: 56px; height: 56px; border-radius: 50%; display: grid; place-items: center; flex: none; margin-bottom: 20px; position: relative; z-index: 1; }
.bw-home .entry .icon svg { width: 27px; height: 27px; }
.bw-home .icon-coral { background: var(--icon-coral-bg); color: var(--coral-deep); }
.bw-home .icon-amber { background: var(--icon-amber-bg); color: var(--icon-amber-fg); }
.bw-home .icon-green { background: var(--icon-green-bg); color: var(--green); }
.dark .bw-home .icon-coral { color: var(--coral-soft); }
.dark .bw-home .icon-green { color: var(--muted-on-dark); }
.bw-home .entry .kind { font-family: var(--mono); font-size: 12.5px; letter-spacing: .06em; color: var(--ink-soft); margin-bottom: 6px; }
.bw-home .entry h3 { font-family: var(--serif); font-weight: 700; font-size: 25px; line-height: 1.3; margin-bottom: 10px; }
.bw-home .entry .desc { color: var(--ink-soft); font-size: 15.5px; margin-bottom: 18px; }
.bw-home .entry ul { list-style: none; margin-bottom: 24px; display: grid; gap: 7px; }
.bw-home .entry ul li { font-size: 15px; display: flex; gap: 9px; align-items: baseline; margin: 0; }
.bw-home .entry ul li::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: var(--amber); flex: none; transform: translateY(-2px); }
.bw-home .entry .foot { margin-top: auto; position: relative; z-index: 1; }
.bw-home .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; text-decoration: none; font-family: inherit; font-weight: 700; font-size: 16px; border-radius: 999px; border: 0; cursor: pointer;
  padding: 13px 24px; min-height: 50px; transition: background .15s ease, transform .15s ease; }
.bw-home .btn:active { transform: scale(.98); }
.bw-home .btn-coral { background: var(--coral); color: #FFF8EC; }
.bw-home .btn-coral:hover { background: var(--coral-deep); }
.bw-home .btn-ink { background: var(--ink); color: var(--cream); }
.bw-home .btn-ink:hover { background: var(--green-deep); color: #FFF8EC; }
.bw-home .btn-line { background: transparent; color: var(--ink); border: 1.5px solid var(--ink); }
.bw-home .btn-line:hover { background: var(--cream-deep); }
.bw-home .btn-block { width: 100%; }
.bw-home .price-row { display: flex; align-items: baseline; gap: 10px; margin-bottom: 6px; flex-wrap: wrap; }
.bw-home .price-now { font-family: var(--serif); font-weight: 900; font-size: 34px; color: var(--coral-deep); font-variant-numeric: tabular-nums; }
.dark .bw-home .price-now { color: var(--coral-soft); }
.bw-home .price-was { color: var(--ink-soft); text-decoration: line-through; font-size: 16px; }
.bw-home .price-off { font-size: 13px; font-weight: 800; color: var(--icon-amber-fg); background: var(--icon-amber-bg); border-radius: 999px; padding: 3px 10px; }
.bw-home .deadline { font-size: 14.5px; font-weight: 600; margin-bottom: 20px; }
.bw-home .deadline b { color: var(--coral-deep); }
.dark .bw-home .deadline b { color: var(--coral-soft); }
.bw-home .sub-links { margin-top: 12px; font-size: 14px; color: var(--ink-soft); text-align: center; }
.bw-home .sub-links a { font-weight: 600; text-decoration: underline; text-underline-offset: 3px; padding: 6px 4px; display: inline-block; min-height: 32px; }
.bw-home .sub-links a:hover { color: var(--coral-deep); }

/* No.02 showcase */
.bw-home .showcase { background: var(--dark); color: var(--cream-on-dark); padding: clamp(64px, 9vw, 110px) 0; overflow: hidden; }
.bw-home .showcase .orbits-dark { position: absolute; left: -260px; bottom: -330px; width: 720px; height: 720px; opacity: .5; pointer-events: none; }
.bw-home .showcase .sec-head h2 { color: var(--cream-on-dark); }
.bw-home .showcase .sec-head .no { color: var(--amber-soft); }
.bw-home .showcase .sec-head p { color: var(--muted-on-dark); }
.bw-home .capsules { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; align-items: stretch; position: relative; z-index: 1; }
@media (max-width: 900px) { .bw-home .capsules { grid-template-columns: 1fr; gap: 30px; } }
.bw-home .capsule { border: 1px solid rgba(246, 236, 212, .22); border-radius: 999px; padding: 52px 30px 46px; text-align: center; background: var(--dark-2); color: var(--cream-on-dark);
  display: flex; flex-direction: column; align-items: center; position: relative; text-decoration: none; transition: border-color .15s ease; }
.bw-home .capsule:hover { border-color: rgba(246, 236, 212, .55); }
@media (max-width: 900px) { .bw-home .capsule { border-radius: 36px; padding: 36px 26px 32px; } }
.bw-home .capsule .step { font-family: var(--mono); font-size: 13px; letter-spacing: .14em; color: var(--amber-soft); margin-bottom: 16px; }
.bw-home .capsule .cdot { width: 64px; height: 64px; border-radius: 50%; display: grid; place-items: center; margin-bottom: 20px; }
.bw-home .capsule .cdot svg { width: 30px; height: 30px; }
.bw-home .cdot-1 { background: var(--coral); color: #FFF3E2; }
.bw-home .cdot-2 { background: var(--amber); color: #3A2703; }
.bw-home .cdot-3 { background: var(--cream-on-dark); color: var(--green-deep); }
.bw-home .capsule h3 { font-family: var(--serif); font-weight: 700; font-size: 24px; margin-bottom: 10px; }
.bw-home .capsule p { color: var(--muted-on-dark); font-size: 15px; max-width: 15em; }
.bw-home .capsule .cprice { margin-top: 18px; font-family: var(--serif); font-weight: 900; font-size: 26px; color: var(--cream-on-dark); max-width: none; }
.bw-home .capsule .cprice small { font-family: var(--sans); font-weight: 600; font-size: 13.5px; color: var(--muted-on-dark); display: block; margin-top: 2px; }
.bw-home .flow-arrow { position: absolute; top: 50%; right: -19px; transform: translateY(-50%); z-index: 2; width: 38px; height: 38px; border-radius: 50%;
  background: var(--cream-on-dark); color: var(--dark); display: grid; place-items: center; font-weight: 800; }
@media (max-width: 900px) { .bw-home .flow-arrow { top: auto; bottom: -25px; right: 50%; transform: translateX(50%) rotate(90deg); } }

/* No.03 lab */
.bw-home .lab { padding: clamp(64px, 8vw, 100px) 0 clamp(30px, 4vw, 48px); }
.bw-home .index-list { border-top: 2px solid var(--ink); }
.bw-home .index-row { display: grid; grid-template-columns: 56px 1fr auto; gap: 6px 20px; align-items: center; padding: 22px 6px; border-bottom: 1px solid var(--line); }
.bw-home .index-row .idx { font-family: var(--serif); font-style: italic; font-size: 19px; color: var(--terra); }
.bw-home .index-row .name { font-family: var(--serif); font-weight: 700; font-size: 21px; line-height: 1.35; text-decoration: none; }
.bw-home .index-row .name:hover { color: var(--coral-deep); text-decoration: underline; text-underline-offset: 4px; }
.bw-home .index-row .one { color: var(--ink-soft); font-size: 15px; grid-column: 2; }
.bw-home .status { grid-row: 1 / span 2; grid-column: 3; align-self: center; font-size: 13.5px; font-weight: 700; border-radius: 999px; padding: 7px 14px; white-space: nowrap;
  display: inline-flex; align-items: center; gap: 7px; min-height: 36px; }
.bw-home .status::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
.bw-home .status-on { background: var(--icon-green-bg); color: var(--green-deep); }
.dark .bw-home .status-on { color: var(--muted-on-dark); }
.bw-home .status-ex { background: var(--icon-coral-bg); color: var(--coral-deep); }
.dark .bw-home .status-ex { color: var(--coral-soft); }
.bw-home .status-soon { background: var(--soon-bg); color: var(--soon-fg); }
@media (max-width: 640px) {
  .bw-home .index-row { grid-template-columns: 40px 1fr; gap: 4px 14px; }
  .bw-home .status { grid-row: auto; grid-column: 2; justify-self: start; margin-top: 6px; }
  .bw-home .index-row .one { grid-column: 2; }
}

/* No.04 works — 움직임은 emilkowalski/skills 원칙대로: transform·opacity 만, 강한 ease-out, UI 반응은 300ms 안,
   마우스가 있는 화면에서만 hover 움직임, 움직임 줄이기 설정이면 이동 없이 흐려지기만 한다. */
.bw-home { --bw-ease-out: cubic-bezier(0.23, 1, 0.32, 1); --bw-ease-in-out: cubic-bezier(0.77, 0, 0.175, 1); }
.bw-home .works { padding: clamp(40px, 6vw, 72px) 0 clamp(20px, 3vw, 32px); }
.bw-home .work-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
@media (max-width: 760px) { .bw-home .work-grid { grid-template-columns: 1fr; gap: 16px; } }
.bw-home .work-card { position: relative; display: flex; flex-direction: column; text-decoration: none; color: inherit; background: var(--paper); border: 1px solid var(--line);
  border-radius: 22px; overflow: hidden; -webkit-tap-highlight-color: transparent; transition: transform 200ms var(--bw-ease-out), border-color 200ms ease; }
.bw-home .work-card::after { content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; box-shadow: 0 18px 40px -22px rgba(44, 32, 21, .45); opacity: 0; transition: opacity 200ms ease; }
.bw-home .work-card:active { transform: scale(.985); transition-duration: 120ms; }
.bw-home .work-card:focus-visible { outline: 2px solid var(--coral); outline-offset: 3px; }
.bw-home .work-card .frame { position: relative; aspect-ratio: 16 / 10; overflow: hidden; background: var(--cream-deep); border-bottom: 1px solid var(--line); }
.bw-home .frame > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; max-width: none; }
.bw-home .frame-eco img { object-position: top; transition: transform 300ms var(--bw-ease-out); }
.bw-home .frame-soap img { object-position: 50% 72%; }
.bw-home .frame-soap .img-alt { object-position: 50% 30%; opacity: 0; transition: opacity 300ms ease; }
.bw-home .frame-color img { object-fit: contain; padding: 4% 3%; }
.bw-home .frame-color .img-alt { clip-path: inset(0 100% 0 0); transition: clip-path 450ms var(--bw-ease-in-out); }
.bw-home .frame-ppt { background: var(--icon-amber-bg); }
.bw-home .frame-ppt .deck { inset: auto; left: 50%; top: 50%; width: 62%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 6px;
  box-shadow: 0 10px 24px -12px rgba(44, 32, 21, .5); transition: transform 260ms var(--bw-ease-out); }
.bw-home .frame-ppt .deck-l { transform: translate(-50%, -50%) translateX(-22%) rotate(-7deg); }
.bw-home .frame-ppt .deck-r { transform: translate(-50%, -50%) translateX(22%) rotate(6deg); }
.bw-home .frame-ppt .deck-c { transform: translate(-50%, -50%) translateY(6%); }
.bw-home .wbody { padding: 22px 24px 24px; display: flex; flex-direction: column; flex: 1; }
.bw-home .wkind { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; font-size: 13.5px; color: var(--ink-soft); margin-bottom: 8px; }
.bw-home .wtag { font-size: 12.5px; font-weight: 800; border-radius: 999px; padding: 3px 10px; }
.bw-home .wtag-real { background: var(--icon-green-bg); color: var(--green-deep); }
.bw-home .wtag-ex { background: var(--icon-coral-bg); color: var(--coral-deep); }
.bw-home .wtag-own { background: var(--icon-amber-bg); color: var(--icon-amber-fg); }
.dark .bw-home .wtag-real { color: var(--muted-on-dark); }
.dark .bw-home .wtag-ex { color: var(--coral-soft); }
.bw-home .work-card h3 { font-family: var(--serif); font-weight: 700; font-size: 22px; line-height: 1.3; margin-bottom: 8px; }
.bw-home .wdesc { color: var(--ink-soft); font-size: 15px; margin-bottom: 16px; }
.bw-home .wgo { margin-top: auto; font-weight: 700; font-size: 15px; display: inline-flex; align-items: center; gap: 6px; }
.bw-home .wgo .arr { display: inline-block; transition: transform 200ms var(--bw-ease-out); }
@media (hover: hover) and (pointer: fine) {
  .bw-home .work-card:hover { transform: translateY(-3px); border-color: color-mix(in srgb, var(--line), var(--ink) 25%); }
  .bw-home .work-card:hover::after { opacity: 1; }
  .bw-home .work-card:active { transform: translateY(-3px) scale(.985); }
  .bw-home .work-card:hover .wgo .arr { transform: translateX(3px); }
  .bw-home .work-card:hover .frame-eco img { transform: scale(1.03); }
  .bw-home .work-card:hover .frame-soap .img-alt { opacity: 1; }
  .bw-home .work-card:hover .frame-color .img-alt { clip-path: inset(0 0 0 0); }
  .bw-home .work-card:hover .deck-l { transform: translate(-50%, -50%) translateX(-30%) rotate(-10deg); }
  .bw-home .work-card:hover .deck-r { transform: translate(-50%, -50%) translateX(30%) rotate(9deg); }
  .bw-home .work-card:hover .deck-c { transform: translate(-50%, -50%) translateY(2%); }
}
/* 처음 화면에 들어올 때 한 번: 아래에서 14px 떠오르며 보인다. 'backwards' 라서 끝나면 hover 움직임을 막지 않는다. */
.bw-home .work-card.is-waiting { opacity: 0; }
.bw-home .work-card.is-in { animation: bw-rise 600ms var(--bw-ease-out) backwards; }
@keyframes bw-rise { from { opacity: 0; transform: translateY(20px); } }
@keyframes bw-fade { from { opacity: 0; } }
/* 마우스 없는 화면: 카드가 60% 보이면 한 번만 미리보기를 보여 주고 돌아온다 (떠오르기가 끝난 뒤 시작). */
.bw-home .work-card.is-demo .frame-soap .img-alt { animation: bw-demo-fade 2800ms ease-in-out 700ms both; }
.bw-home .work-card.is-demo .frame-color .img-alt { animation: bw-demo-wipe 2800ms var(--bw-ease-in-out) 700ms both; }
.bw-home .work-card.is-demo .deck-l { animation: bw-demo-deck-l 2200ms var(--bw-ease-in-out) 700ms both; }
.bw-home .work-card.is-demo .deck-r { animation: bw-demo-deck-r 2200ms var(--bw-ease-in-out) 700ms both; }
.bw-home .work-card.is-demo .frame-eco img { animation: bw-demo-zoom 2400ms var(--bw-ease-in-out) 700ms both; }
@keyframes bw-demo-fade { 0%, 100% { opacity: 0; } 25%, 70% { opacity: 1; } }
@keyframes bw-demo-wipe { 0% { clip-path: inset(0 100% 0 0); } 30%, 70% { clip-path: inset(0 0 0 0); } 100% { clip-path: inset(0 0 0 100%); } }
@keyframes bw-demo-deck-l { 0%, 100% { transform: translate(-50%, -50%) translateX(-22%) rotate(-7deg); } 35%, 65% { transform: translate(-50%, -50%) translateX(-30%) rotate(-11deg); } }
@keyframes bw-demo-deck-r { 0%, 100% { transform: translate(-50%, -50%) translateX(22%) rotate(6deg); } 35%, 65% { transform: translate(-50%, -50%) translateX(30%) rotate(10deg); } }
@keyframes bw-demo-zoom { 0%, 100% { transform: none; } 40%, 70% { transform: scale(1.05); } }
@media (prefers-reduced-motion: reduce) {
  .bw-home .work-card.is-in { animation-name: bw-fade; animation-duration: 400ms; animation-delay: 0ms !important; }
  .bw-home .work-card, .bw-home .work-card:hover, .bw-home .work-card:active { transform: none !important; }
  .bw-home .frame-eco img, .bw-home .wgo .arr { transform: none !important; }
  .bw-home .frame-ppt .deck { transition: none; }
  .bw-home .frame-ppt .deck-l { transform: translate(-50%, -50%) translateX(-22%) rotate(-7deg) !important; }
  .bw-home .frame-ppt .deck-r { transform: translate(-50%, -50%) translateX(22%) rotate(6deg) !important; }
  .bw-home .frame-ppt .deck-c { transform: translate(-50%, -50%) translateY(6%) !important; }
  .bw-home .frame-color .img-alt { clip-path: none; opacity: 0; transition: opacity 300ms ease; }
  .bw-home .work-card:hover .frame-color .img-alt { opacity: 1; }
}

/* No.05 pricing */
.bw-home .pricing { padding: clamp(40px, 6vw, 72px) 0 clamp(56px, 7vw, 88px); }
.bw-home .early { display: flex; align-items: center; gap: 14px; margin-bottom: 16px; padding: 16px 22px; border-radius: 18px; text-decoration: none;
  background: var(--coral); color: #FFF8EC; transition: background .15s ease; }
.bw-home .early:hover { background: var(--coral-deep); }
.bw-home .early-tag { flex: none; font-family: var(--mono); font-size: 12.5px; font-weight: 500; letter-spacing: .06em; background: rgba(255, 248, 236, .2); border-radius: 999px; padding: 4px 12px; }
.bw-home .early-text { flex: 1; font-size: 15.5px; line-height: 1.55; }
.bw-home .early-go { flex: none; font-weight: 800; font-size: 18px; }
@media (max-width: 640px) { .bw-home .early { flex-wrap: wrap; } .bw-home .early-go { display: none; } }
.bw-home .price-table { border: 1px solid var(--line); border-radius: 22px; overflow: hidden; background: var(--paper); }
.bw-home .price-row-item { display: grid; grid-template-columns: 1fr auto; gap: 6px 18px; align-items: center; padding: 26px 30px; }
.bw-home .price-row-item + .price-row-item { border-top: 1px solid var(--line); }
.bw-home .price-row-item.featured { background: var(--featured-bg); }
.bw-home .price-row-item .pname { font-family: var(--serif); font-weight: 700; font-size: 22px; }
.bw-home .price-row-item .pdesc { color: var(--ink-soft); font-size: 15px; grid-column: 1; }
.bw-home .price-row-item .pprice { grid-row: 1 / span 2; grid-column: 2; font-family: var(--serif); font-weight: 900; font-size: clamp(26px, 4vw, 34px); white-space: nowrap; font-variant-numeric: tabular-nums; }
.bw-home .price-row-item .pprice small { font-family: var(--sans); font-size: 15px; font-weight: 700; }
.bw-home .price-row-item .pprice-text { font-size: clamp(20px, 3vw, 24px); }
@media (max-width: 640px) {
  .bw-home .price-row-item { grid-template-columns: 1fr; padding: 22px; }
  .bw-home .price-row-item .pprice { grid-row: auto; grid-column: auto; }
  .bw-home .price-row-item .pdesc { grid-column: auto; }
}
.bw-home .pricing .note { margin-top: 14px; color: var(--ink-soft); font-size: 14px; }
.bw-home .pricing .note + .note { margin-top: 6px; }
.bw-home .pricing .note a { color: var(--ink); font-weight: 700; text-decoration: underline; text-underline-offset: 3px; }
.bw-home .pricing .cta-row { margin-top: 28px; display: flex; align-items: center; gap: 12px 16px; flex-wrap: wrap; }
.bw-home .pricing .cta-row .hint { color: var(--ink-soft); font-size: 15px; }
.bw-home .pricing .cta-row .hint a { text-decoration: underline; text-underline-offset: 3px; }

/* No.05 notes */
.bw-home .notes { padding: 0 0 clamp(64px, 8vw, 100px); }
.bw-home .notes .post-list { border-top: 2px solid var(--ink); }
.bw-home .notes .post-list li:first-child { border-top: 0; }
.bw-home .notes .post-list li { border-color: var(--line); }
.bw-home .notes .post-title { font-family: var(--serif); font-weight: 700; color: var(--ink); }
.bw-home .notes .post-list a:hover .post-title { color: var(--coral-deep); }
.bw-home .notes .post-meta, .bw-home .notes .post-summary { color: var(--ink-soft); }
</style>
