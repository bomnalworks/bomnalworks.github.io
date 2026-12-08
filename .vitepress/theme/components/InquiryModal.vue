<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue'
import InquiryForm from './InquiryForm.vue'

const open = ref(false)
const activePlan = ref('')
const dialogRef = ref<HTMLElement | null>(null)
const offsetX = ref(0)
const offsetY = ref(0)
const dragging = ref(false)

let startPointerX = 0
let startPointerY = 0
let startOffsetX = 0
let startOffsetY = 0

function closeModal() {
  dragging.value = false
  open.value = false
}

function onHeadPointerDown(ev: PointerEvent) {
  // 닫기 버튼 클릭이나 마우스 좌클릭 외에는 드래그하지 않는다
  if (ev.button !== 0 && ev.pointerType === 'mouse') return
  if ((ev.target as HTMLElement | null)?.closest('.if-modal-close')) return
  dragging.value = true
  startPointerX = ev.clientX
  startPointerY = ev.clientY
  startOffsetX = offsetX.value
  startOffsetY = offsetY.value
  ;(ev.currentTarget as HTMLElement)?.setPointerCapture?.(ev.pointerId)
}

function onHeadPointerMove(ev: PointerEvent) {
  if (!dragging.value) return
  const nextX = startOffsetX + (ev.clientX - startPointerX)
  const nextY = startOffsetY + (ev.clientY - startPointerY)
  const w = dialogRef.value?.offsetWidth ?? 600
  const h = dialogRef.value?.offsetHeight ?? 500
  const maxX = Math.max(0, (window.innerWidth - w) / 2 + w * 0.4)
  const maxY = Math.max(0, (window.innerHeight - h) / 2 + h * 0.3)
  offsetX.value = Math.min(maxX, Math.max(-maxX, nextX))
  offsetY.value = Math.min(maxY, Math.max(-maxY, nextY))
}

function onHeadPointerUp(ev: PointerEvent) {
  if (!dragging.value) return
  dragging.value = false
  ;(ev.currentTarget as HTMLElement)?.releasePointerCapture?.(ev.pointerId)
}

function onDocumentClick(ev: MouseEvent) {
  const trigger = (ev.target as HTMLElement | null)?.closest?.<HTMLElement>('[data-plan]')
  if (!trigger) return
  ev.preventDefault()
  activePlan.value = trigger.dataset.plan || ''
  offsetX.value = 0
  offsetY.value = 0
  open.value = true
  nextTick(() => {
    document.getElementById('modal-if-name')?.focus()
  })
}

function onKeydown(ev: KeyboardEvent) {
  if (ev.key === 'Escape' && open.value) {
    closeModal()
  }
}

watch(open, (val) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = val ? 'hidden' : ''
  }
})

onMounted(() => {
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onKeydown)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="if-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="if-modal-title" @click.self="closeModal">
      <div
        ref="dialogRef"
        class="if-modal-dialog"
        :class="{ dragging }"
        :style="{ transform: `translate3d(${offsetX}px, ${offsetY}px, 0)` }"
      >
        <div
          class="if-modal-head"
          @pointerdown="onHeadPointerDown"
          @pointermove="onHeadPointerMove"
          @pointerup="onHeadPointerUp"
          @pointercancel="onHeadPointerUp"
        >
          <div>
            <h2 id="if-modal-title">상담 문의</h2>
            <p>내용을 남겨 주시면 확인하는 대로 빠른 시일 안에 답장드립니다.</p>
          </div>
          <button type="button" class="if-modal-close" aria-label="창 닫기" @click="closeModal">×</button>
        </div>
        <InquiryForm id-prefix="modal-if" :selected-plan="activePlan" @submitted="closeModal" />
      </div>
    </div>
  </Teleport>
</template>
