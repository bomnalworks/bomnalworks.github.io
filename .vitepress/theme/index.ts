import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import PostList from './components/PostList.vue'
import AdSlot from './components/AdSlot.vue'
import HeroScene from './components/HeroScene.vue'
import InquiryForm from './components/InquiryForm.vue'
import InquiryModal from './components/InquiryModal.vue'
import BomnalHeader from './components/BomnalHeader.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'layout-top': () => h(BomnalHeader),
      'doc-after': () => h(AdSlot),
      'home-hero-after': () => h(HeroScene),
      'layout-bottom': () => h(InquiryModal)
    }),
  enhanceApp({ app }) {
    app.component('PostList', PostList)
    app.component('InquiryForm', InquiryForm)
  }
} satisfies Theme
