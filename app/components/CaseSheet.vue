<script setup lang="ts">
import type { CaseSheetContent } from '~/data/portfolio'

const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const panel = useTemplateRef<HTMLElement>('panel')
const closeButton = useTemplateRef<HTMLButtonElement>('closeButton')
const scrollArea = useTemplateRef<HTMLElement>('scrollArea')
const study = shallowRef<CaseSheetContent | null>(null)
const phase = shallowRef<'closed' | 'open' | 'closing'>('closed')
let closeTimer: number | undefined
let pointerStartedOnBackdrop = false

function clearCloseTimer() {
  if (closeTimer !== undefined) window.clearTimeout(closeTimer)
  closeTimer = undefined
}

async function open(content: CaseSheetContent) {
  clearCloseTimer()
  study.value = content
  if (!dialog.value?.open) phase.value = 'closed'
  await nextTick()
  if (!dialog.value) return
  if (!dialog.value.open) {
    dialog.value.showModal()
    // Establish the off-screen pose before starting the transition in this same frame.
    void panel.value?.offsetHeight
    void getComputedStyle(dialog.value, '::backdrop').opacity
  }
  if (scrollArea.value) scrollArea.value.scrollTop = 0
  phase.value = 'open'
  closeButton.value?.focus({ preventScroll: true })
}

function finishClose() {
  clearCloseTimer()
  dialog.value?.close()
}

function close() {
  if (!dialog.value?.open || phase.value === 'closing') return
  phase.value = 'closing'
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    finishClose()
    return
  }
  const duration = Number.parseFloat(getComputedStyle(dialog.value).getPropertyValue('--sheet-close-duration'))
  closeTimer = window.setTimeout(finishClose, duration + 50)
}

function onNativeClose() {
  if (dialog.value?.open) return
  clearCloseTimer()
  study.value = null
  phase.value = 'closed'
  pointerStartedOnBackdrop = false
}

function onBackdropClick(event: MouseEvent) {
  if (pointerStartedOnBackdrop && event.target === event.currentTarget) close()
}

function onPanelTransitionEnd(event: TransitionEvent) {
  const surface = panel.value
  if (!surface || phase.value !== 'closing' || event.target !== surface || event.propertyName !== 'transform') return
  // An opening transition can finish just as dismissal starts; only close once off-screen.
  if (surface.getBoundingClientRect().top >= window.innerHeight - 1) finishClose()
}

function onTabKey(event: KeyboardEvent) {
  const controls = dialog.value?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]')
  if (!controls?.length) return
  const first = controls[0]!
  const last = controls[controls.length - 1]!
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus({ preventScroll: true })
  }
}

onBeforeUnmount(() => {
  clearCloseTimer()
  dialog.value?.close()
})

defineExpose({ open })
</script>

<template>
  <dialog
    ref="dialog"
    class="case-sheet"
    :class="{ 'case-sheet--open': phase === 'open', 'case-sheet--closing': phase === 'closing' }"
    :aria-label="`Кейс: ${study?.title ?? ''}`"
    aria-describedby="case-sheet-description"
    @cancel.prevent="close"
    @close="onNativeClose"
    @keydown.tab="onTabKey"
    @pointerdown="pointerStartedOnBackdrop = $event.target === $event.currentTarget"
    @click="onBackdropClick"
  >
    <div ref="panel" class="case-sheet__panel" @transitionend="onPanelTransitionEnd">
      <button ref="closeButton" class="case-sheet__close" type="button" autofocus aria-label="Закрыть кейс" @click="close">
        <img class="case-sheet__close-default" src="/images/case-sheet-close.svg" width="40" height="40" alt="" />
        <img class="case-sheet__close-hover" src="/images/case-sheet-close-hover.svg" width="40" height="40" alt="" />
      </button>
      <div ref="scrollArea" class="case-sheet__scroll">
        <div class="case-sheet__content">
          <img class="case-sheet__illustration" src="/images/case-sheet-illustration.svg" width="343" height="358" alt="" />
          <h2 class="case-sheet__title">Скоро тут будет описание&nbsp;кейса</h2>
          <p id="case-sheet-description" class="case-sheet__description">а&nbsp;пока вы можете посетить сайт готового продукта</p>
          <a class="case-sheet__link" :href="study?.href" target="_blank" rel="noopener noreferrer">Перейти на&nbsp;сайт</a>
        </div>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.case-sheet, .case-sheet::backdrop { --sheet-open-duration: 600ms; --sheet-close-duration: 400ms; --sheet-easing: ease; }
.case-sheet { position: fixed; inset: 0; inline-size: 100vw; block-size: 100dvh; max-inline-size: none; max-block-size: none; margin: 0; padding: 62px 0 0; border: 0; background: transparent; color: var(--text-primary); overflow: clip; }
.case-sheet::backdrop { background: rgb(30 34 38 / 25%); opacity: 0; transition: opacity var(--sheet-close-duration) var(--sheet-easing); }
.case-sheet--open::backdrop { opacity: 1; }
.case-sheet__panel { position: relative; block-size: 100%; overflow: clip; border-radius: 56px 56px 0 0; background: white; transform: translate3d(0, 100vh, 0); transition: transform var(--sheet-close-duration) var(--sheet-easing); }
.case-sheet--open .case-sheet__panel { transform: translate3d(0, 0, 0); transition-duration: var(--sheet-open-duration); }
.case-sheet__close { position: absolute; z-index: 1; inset-block-start: 30px; inset-inline-end: 30px; display: grid; place-items: center; inline-size: 64px; block-size: 64px; border-radius: 50%; background: white; }
.case-sheet__close img { grid-area: 1 / 1; transition: opacity 150ms ease-out; }
.case-sheet__close-hover { opacity: 0; }
.case-sheet__close:is(:hover, :focus-visible) .case-sheet__close-default { opacity: 0; }
.case-sheet__close:is(:hover, :focus-visible) .case-sheet__close-hover { opacity: 1; }
.case-sheet__scroll { block-size: 100%; overflow-y: auto; overscroll-behavior: contain; }
.case-sheet__content { display: flex; flex-direction: column; align-items: center; min-block-size: 100%; padding: clamp(80px, calc(50dvh - 336px), 204px) 32px 64px; text-align: center; }
.case-sheet__illustration { display: block; flex-shrink: 0; max-inline-size: 100%; block-size: auto; }
.case-sheet__title { max-inline-size: 100%; margin-block-start: 34.8818px; font: 700 54px/68px var(--font-hand); text-wrap: balance; }
.case-sheet__description { max-inline-size: 100%; margin-block-start: 24.3785px; color: var(--text-secondary); font: 500 24px/29px var(--font-body); text-wrap: balance; }
.case-sheet__link { position: relative; isolation: isolate; display: grid; place-items: center; flex-shrink: 0; inline-size: min(336px, 100%); block-size: 82px; margin-block-start: 61.7397px; background: url('/images/case-sheet-button.svg') center / 100% 100% no-repeat; color: var(--text-primary); font: 400 40px/48px var(--font-hand); transition: color var(--transition); }
.case-sheet__link::before { content: ''; position: absolute; z-index: -1; inset: 0; background: var(--accent); mask: url('/images/case-sheet-button.svg') center / 100% 100% no-repeat; opacity: 0; transition: opacity var(--transition); }
.case-sheet__link:is(:hover, :focus-visible) { color: white; }
.case-sheet__link:is(:hover, :focus-visible)::before { opacity: 1; }
@media (max-height: 900px) {
  .case-sheet__illustration { inline-size: 290px; }
}
@media (max-width: 700px) {
  .case-sheet { padding-block-start: 24px; }
  .case-sheet__panel { border-radius: 32px 32px 0 0; }
  .case-sheet__close { inset-block-start: 12px; inset-inline-end: 12px; inline-size: 56px; block-size: 56px; }
  .case-sheet__content { padding: 80px 24px 32px; }
  .case-sheet__illustration { inline-size: min(240px, 72vw); }
  .case-sheet__title { margin-block-start: 28px; font-size: 44px; line-height: 1.25; }
  .case-sheet__description { margin-block-start: 16px; font-size: 23px; line-height: 1.25; }
  .case-sheet__link { margin-block-start: 32px; }
}
@media (prefers-reduced-motion: reduce) {
  .case-sheet::backdrop, .case-sheet__panel { transition: none !important; }
  .case-sheet__close img, .case-sheet__link, .case-sheet__link::before { transition: none !important; }
}
</style>
