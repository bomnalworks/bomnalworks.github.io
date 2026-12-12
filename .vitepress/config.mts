import { defineConfig } from 'vitepress'
import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// 예약 발행: blog/*.md 의 date 가 오늘(한국 시간)보다 뒤면 빌드에서 뺀다.
// 매일 아침 예약 빌드가 돌면서 날짜가 된 글이 자동으로 공개된다. (.github/workflows/deploy.yml 의 schedule)
// draft: true 인 글은 날짜와 상관없이 뺀다.
const blogDir = fileURLToPath(new URL('../blog/', import.meta.url))
const todayKst = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10)
const scheduled = readdirSync(blogDir)
  .filter((f) => f.endsWith('.md') && f !== 'index.md')
  .filter((f) => {
    const head = readFileSync(blogDir + f, 'utf-8').split(/^---\s*$/m)[1] ?? ''
    const date = head.match(/^date:\s*['"]?(\d{4}-\d{2}-\d{2})/m)?.[1]
    const draft = /^draft:\s*true\s*$/m.test(head)
    return draft || !date || date > todayKst
  })
  .map((f) => `blog/${f}`)

const PLAY_URL = 'https://play.bomnalworks.com/'   // 패밀리 사이트 (메뉴와 푸터)
const SEO_URL = 'https://seo.bomnalworks.com/'     // 무료 도구 (SEO·검색등록 진단)

// 방문 통계(Google 애널리틱스 4). play.bomnalworks.com 과 같은 측정 ID - 보고서에서 '호스트 이름'으로 두 사이트를 나눠 본다.
// 쪽을 옮길 때(SPA)의 페이지 조회는 GA4 웹 스트림의 '향상된 측정 - 브라우저 기록 이벤트 기반 페이지 변경'이 센다.
// 무엇을 모으는지는 /privacy 에 적었다. 바꾸면 그 페이지도 같이 고친다.
// 공유 미리보기 이미지. 그림을 바꾸면 v 값을 올려야 카카오톡·페이스북 등이 예전 그림을 버리고 새로 가져간다.
const OG_IMAGE = 'https://bomnalworks.com/og.png?v=20261212'

const GA_ID = 'G-VFY32V5YRJ'

// 애드센스 승인을 받으면 아래 두 값을 채운다. 비어 있으면 광고 자리는 화면에 아무것도 그리지 않는다.
const ADSENSE_CLIENT = ''   // 예: 'ca-pub-0000000000000000'
const ADSENSE_SLOT = ''     // 글 하단 광고 단위 ID

// 무료 문의 웹폼(Web3Forms, 월 250건 무료). https://web3forms.com 에서 contact@bomnalworks.com 으로 받은 Access Key 를 넣는다.
// 비어 있는 동안은 방문자 메일 프로그램 + 클립보드 복사로 동작한다.
const WEB3FORMS_KEY = '76419534-aeb8-4dbd-b840-cc71e9040d3a'

export default defineConfig({
  lang: 'ko-KR',
  title: '봄날웍스',
  titleTemplate: ':title | 봄날웍스',
  description: '작게 만들고, 숫자 그대로 적습니다. 작은 사업체의 업무 시스템과 0원 홈페이지를 만들고, 그 과정을 전자책과 블로그에 남깁니다.',
  cleanUrls: true,
  lastUpdated: false,
  srcExclude: ['README.md', 'AGENTS.md', ...scheduled],
  sitemap: { hostname: 'https://bomnalworks.com' },
  transformHead({ pageData }) {
    const rel = pageData.relativePath
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '')
    const canonical = `https://bomnalworks.com/${rel}`
    const isHome = rel === ''
    const isBlogPost = rel.startsWith('blog/') && rel !== 'blog/'
    const pageTitle = pageData.title
      ? `${pageData.title} | 봄날웍스`
      : '봄날웍스 | 작게 만들고, 숫자 그대로 적습니다'
    const pageDesc =
      pageData.description ||
      pageData.frontmatter?.description ||
      '작게 만들고, 숫자 그대로 적습니다. 작은 사업체의 업무 시스템과 0원 홈페이지를 만들고, 그 과정을 전자책과 블로그에 남깁니다.'

    const jsonLd = isHome
      ? {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              name: '봄날웍스 (봄날의곰)',
              url: 'https://bomnalworks.com/',
              email: 'contact@bomnalworks.com',
              logo: 'https://bomnalworks.com/icon-512.png',
              sameAs: [
                'https://www.threads.com/@bomnalworks',
                'https://www.instagram.com/bomnalworks/',
                'https://www.facebook.com/profile.php?id=61596834332851'
              ]
            },
            {
              '@type': 'WebSite',
              name: '봄날웍스',
              url: 'https://bomnalworks.com/',
              inLanguage: 'ko-KR'
            }
          ]
        }
      : isBlogPost
        ? {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: pageData.title || '봄날웍스 기록',
            description: pageDesc,
            url: canonical,
            image: OG_IMAGE,
            author: { '@type': 'Organization', name: '봄날웍스', url: 'https://bomnalworks.com/' },
            ...(pageData.frontmatter?.date ? { datePublished: String(pageData.frontmatter.date).slice(0, 10) } : {})
          }
        : {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: pageTitle,
            description: pageDesc,
            url: canonical,
            isPartOf: { '@type': 'WebSite', name: '봄날웍스', url: 'https://bomnalworks.com/' }
          }

    return [
      ['link', { rel: 'canonical', href: canonical }],
      ['meta', { property: 'og:type', content: isBlogPost ? 'article' : 'website' }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDesc }],
      ['meta', { property: 'og:url', content: canonical }],
      ['script', { type: 'application/ld+json' }, JSON.stringify(jsonLd)]
    ]
  },
  head: [
    // 브랜드 색·로고: bomnal/brand/BRAND.md (로고 원본 brand/logo/, 공유 이미지 brand/src/og.html)
    ['meta', { name: 'theme-color', content: '#f7f4ed', media: '(prefers-color-scheme: light)' }],
    ['meta', { name: 'theme-color', content: '#1e1a16', media: '(prefers-color-scheme: dark)' }],
    // 2026-12-12 종이비행기 로고로 교체 (헤더 /logo/plane.svg, 파비콘 favicon.svg·favicon.ico·apple-touch-icon.png, 공유 이미지 og.png)
    ['link', { rel: 'icon', href: '/favicon.ico', sizes: '48x48' }],
    ['link', { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
    ['meta', { property: 'og:image', content: OG_IMAGE }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { property: 'og:site_name', content: '봄날웍스' }],
    ['meta', { property: 'og:locale', content: 'ko_KR' }],
    // 실제 도메인에서만 켠다. localhost·사내 IP·미리보기 서버 조회는 통계에 넣지 않는다
    ['script', {}, `if (location.hostname === 'bomnalworks.com' || location.hostname === 'www.bomnalworks.com') { window.dataLayer = window.dataLayer || []; window.gtag = function(){dataLayer.push(arguments)}; gtag('js', new Date()); gtag('config', '${GA_ID}', { anonymize_ip: true }); var ga = document.createElement('script'); ga.async = true; ga.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_ID}'; document.head.appendChild(ga) }`],
    ...(ADSENSE_CLIENT
      ? [['script', { async: '', crossorigin: 'anonymous', src: `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}` }] as [string, Record<string, string>]]
      : [])
  ],
  themeConfig: {
    siteTitle: '봄날웍스',
    logo: { src: '/logo/plane.svg', alt: '' },
    // 손 · 책 · 앱 · 도구 · 놀이 + 블로그(기록) (BRAND.md 1·6장)
    nav: [
      { text: '손', link: '/work', activeMatch: '^/work' },
      { text: '책', link: '/books', activeMatch: '^/books' },
      { text: '앱', link: '/app', activeMatch: '^/app' },
      {
        text: '도구',
        items: [
          { text: '무료 SEO · 검색등록 진단', link: SEO_URL },
          { text: '전체 한눈에 보기', link: '/services' }
        ]
      },
      { text: '놀이', link: PLAY_URL },
      { text: '기록', link: '/blog/', activeMatch: '^/blog/' }
    ],
    outline: { label: '이 글의 순서', level: [2, 3] },
    docFooter: { prev: '이전 글', next: '다음 글' },
    darkModeSwitchLabel: '화면 밝기',
    returnToTopLabel: '맨 위로',
    sidebarMenuLabel: '메뉴',
    footer: {
      message: `작게 만들고, 숫자 그대로 적습니다.<br>봄날의곰 (Bomnal Works) · 사업자등록번호 264-01-02496 · contact@bomnalworks.com<br><a href="/services">한눈에 보기</a> · <a href="${SEO_URL}">무료 SEO 진단</a> · <a href="${PLAY_URL}">봄날 운세 오락실</a> · <a href="/privacy">개인정보처리방침</a><br>소식 · <a href="https://www.threads.com/@bomnalworks">스레드</a> · <a href="https://www.instagram.com/bomnalworks/">인스타그램</a> · <a href="https://www.facebook.com/profile.php?id=61596834332851">페이스북</a>`,
      copyright: '© 2026 Bomnal Works'
    },
    // 테마 컴포넌트가 읽는 값
    // @ts-ignore
    adsense: { client: ADSENSE_CLIENT, slot: ADSENSE_SLOT },
    // @ts-ignore
    web3formsKey: WEB3FORMS_KEY
  }
})
