<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { useData } from 'vitepress'

const OPTIONS = [
  { label: '0원 홈페이지 세팅 (15만 원 · VAT 별도)', tag: '15만원-세팅' },
  { label: '가게·1인 소개 사이트 (30만 원 · VAT 별도)', tag: '30만원-신규' },
  { label: '기업·기존 사이트 이전 및 리뉴얼 (50만 원 · VAT 별도)', tag: '50만원-기업' },
  { label: '상시 서버·DB 업무 시스템 (별도 협의 · VAT 별도)', tag: 'DB시스템-협의' },
  { label: '기타 문의', tag: '기타문의' }
] as const

const OPTION_LABELS: readonly string[] = OPTIONS.map((o) => o.label)
const TO_EMAIL = 'contact@bomnalworks.com'

const props = defineProps<{
  selectedPlan?: string
  idPrefix?: string
}>()

const emit = defineEmits<{
  submitted: []
}>()

const { theme } = useData()
const prefix = props.idPrefix || 'if'

const category = ref<string>(
  props.selectedPlan && OPTION_LABELS.includes(props.selectedPlan)
    ? props.selectedPlan
    : OPTIONS[0].label
)
const senderName = ref('')
const email = ref('')
const phone = ref('')
const refLink = ref('')
const message = ref('')
const agreed = ref(false)
const botcheck = ref(false)

const submitting = ref(false)
const statusText = ref('')
const statusOk = ref(true)

watch(
  () => props.selectedPlan,
  (val) => {
    if (val && OPTION_LABELS.includes(val)) {
      category.value = val
    }
  }
)

onMounted(() => {
  if (props.selectedPlan || typeof window === 'undefined') return
  const q = new URLSearchParams(window.location.search).get('plan')
  const map: Record<string, string> = {
    setup: OPTIONS[0].label,
    new: OPTIONS[1].label,
    renewal: OPTIONS[2].label,
    db: OPTIONS[3].label
  }
  if (q && map[q]) category.value = map[q]
})

async function onSubmit() {
  if (botcheck.value) return
  if (!senderName.value.trim() || !email.value.trim() || !message.value.trim() || !agreed.value) {
    statusOk.value = false
    statusText.value = '필수 항목과 개인정보 수집·이용 동의를 확인해 주세요.'
    return
  }

  const accessKey: string = (theme.value as { web3formsKey?: string })?.web3formsKey?.trim() || ''
  const tag = OPTIONS.find((o) => o.label === category.value)?.tag ?? '기타문의'
  const subject = `[봄날웍스][${tag}] ${senderName.value.trim()}`
  const payload: Record<string, string> = {
    '상담 유형': category.value,
    '이름·상호': senderName.value.trim(),
    '이메일': email.value.trim(),
    ...(phone.value.trim() ? { '연락처': phone.value.trim() } : {}),
    ...(refLink.value.trim() ? { '참고 링크': refLink.value.trim() } : {}),
    '문의 내용': message.value.trim()
  }

  // Web3Forms 키가 비어 있으면 메일 프로그램 + 클립보드 복사 폴백
  if (!accessKey) {
    const body = Object.entries(payload)
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n')
    const copied = navigator.clipboard
      ? await navigator.clipboard.writeText(body).then(() => true, () => false)
      : false
    const full = `mailto:${TO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    const hint = copied
      ? '(복사해 둔 문의 내용을 여기에 붙여 넣어 주세요)'
      : '(문의 내용이 길어 다 담지 못했습니다. 양식에 적은 내용을 옮겨 적어 주세요)'
    window.location.href =
      full.length > 1800
        ? `mailto:${TO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(hint)}`
        : full
    statusOk.value = true
    statusText.value = copied
      ? `메일 프로그램이 열리면 보내기를 눌러 주세요. 열리지 않으면 ${TO_EMAIL} 로 붙여 넣어 보내 주세요(내용은 클립보드에 복사했습니다).`
      : `메일 프로그램이 열리면 보내기를 눌러 주세요. 열리지 않으면 ${TO_EMAIL} 로 직접 보내 주세요.`
    return
  }

  submitting.value = true
  statusOk.value = true
  statusText.value = '보내는 중입니다…'

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: accessKey,
        subject,
        from_name: '봄날웍스 홈페이지',
        replyto: email.value.trim(),
        ...payload
      })
    })
    const json = await res.json().catch(() => ({}))
    if (!res.ok || !json.success) {
      throw new Error(json.message || String(res.status))
    }
    senderName.value = ''
    email.value = ''
    phone.value = ''
    refLink.value = ''
    message.value = ''
    agreed.value = false
    statusText.value = ''
    window.alert('상담이 접수되었습니다.\n확인하는 대로 빠른 시일 안에 답장드리겠습니다.')
    emit('submitted')
  } catch {
    statusOk.value = false
    statusText.value = `전송에 실패했습니다. 잠시 뒤 다시 시도하거나 ${TO_EMAIL} 로 직접 보내 주세요.`
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <form class="inquiry-form" @submit.prevent="onSubmit">
    <div class="if-field if-full">
      <label :for="`${prefix}-category`">상담 유형</label>
      <select :id="`${prefix}-category`" v-model="category">
        <option v-for="opt in OPTIONS" :key="opt.tag" :value="opt.label">{{ opt.label }}</option>
      </select>
    </div>

    <div class="if-field">
      <label :for="`${prefix}-name`">이름 또는 상호 <em>*</em></label>
      <input :id="`${prefix}-name`" v-model="senderName" type="text" required maxlength="80" autocomplete="name" placeholder="예: 봄날공방 / 홍길동" />
    </div>

    <div class="if-field">
      <label :for="`${prefix}-email`">답장 받을 이메일 <em>*</em></label>
      <input :id="`${prefix}-email`" v-model="email" type="email" required maxlength="120" autocomplete="email" placeholder="name@example.com" />
    </div>

    <div class="if-field">
      <label :for="`${prefix}-phone`">연락처 <small>(선택)</small></label>
      <input :id="`${prefix}-phone`" v-model="phone" type="tel" maxlength="30" autocomplete="tel" placeholder="010-0000-0000" />
    </div>

    <div class="if-field">
      <label :for="`${prefix}-link`">참고 사이트 · 파일 공유 링크 <small>(선택)</small></label>
      <input :id="`${prefix}-link`" v-model="refLink" type="url" maxlength="300" placeholder="https:// (구글 드라이브·노션·참고 주소)" />
    </div>

    <div class="if-field if-full">
      <label :for="`${prefix}-msg`">문의 내용 <em>*</em> <small>({{ message.length }} / 2,000자)</small></label>
      <textarea
        :id="`${prefix}-msg`"
        v-model="message"
        rows="4"
        required
        maxlength="2000"
        placeholder="하시는 일(업종), 원하시는 일정, 도메인 보유 여부나 불편한 점을 편하게 적어 주세요."
      />
    </div>

    <p class="if-file-tip if-full">
      시안 이미지·HTML·ZIP 파일 첨부가 필요하면 구글 드라이브·노션 공유 링크를 위에 적거나,
      <a href="mailto:contact@bomnalworks.com?subject=%5B%EB%B4%84%EB%82%A0%EC%9B%8D%EC%8A%A4%20%EC%83%81%EB%8B%B4%5D%20">contact@bomnalworks.com</a>으로 직접 첨부해 보내 주세요(메일 첨부는 10MB 이하 권장, 더 크면 공유 링크 이용).
    </p>

    <div class="if-agree if-full">
      <p>
        <strong>수집 항목</strong> 이름·상호, 이메일, 문의 내용, 상담 유형(선택: 연락처, 참고 링크) ·
        <strong>이용 목적</strong> 상담 답변 및 견적·작업 진행 ·
        <strong>보관 기간</strong> 문의 처리 완료 시 삭제(계약 체결 시 세법 기준 5년).
        자세한 내용은 <a href="/privacy">개인정보처리방침</a>에서 확인하실 수 있습니다.
      </p>
      <label class="if-check">
        <input v-model="agreed" type="checkbox" required />
        <span>개인정보 수집·이용에 동의합니다 (필수)</span>
      </label>
    </div>

    <div class="if-hp" aria-hidden="true">
      <input v-model="botcheck" type="checkbox" tabindex="-1" autocomplete="off" />
    </div>

    <div class="if-actions if-full">
      <button class="if-submit" type="submit" :disabled="submitting">
        {{ submitting ? '보내는 중…' : '상담 보내기' }}
      </button>
      <span class="if-reply-note">평일 저녁과 주말에 답장드립니다.</span>
    </div>

    <p v-if="statusText" class="if-status if-full" :class="statusOk ? 'ok' : 'err'" role="status" aria-live="polite">
      {{ statusText }}
    </p>
  </form>
</template>
