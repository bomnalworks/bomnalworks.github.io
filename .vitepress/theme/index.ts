import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import PostList from './components/PostList.vue'
import AdSlot from './components/AdSlot.vue'
import InquiryForm from './components/InquiryForm.vue'
import InquiryModal from './components/InquiryModal.vue'
import BomnalHeader from './components/BomnalHeader.vue'
import BomnalHome from './components/BomnalHome.vue'
import BomnalFooter from './components/BomnalFooter.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'layout-top': () => h(BomnalHeader),
      'doc-after': () => h(AdSlot),
      // 공통 푸터(themeConfig.footer 대신) + 상담 모달
      'layout-bottom': () => [h(BomnalFooter), h(InquiryModal)]
    }),
  enhanceApp({ app }) {
    app.component('PostList', PostList)
    app.component('InquiryForm', InquiryForm)
    app.component('BomnalHome', BomnalHome)
  }
} satisfies Theme
