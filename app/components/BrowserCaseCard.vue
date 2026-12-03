<script setup lang="ts">
import type { BrowserCaseContent } from '~/data/portfolio'

defineProps<{ study: BrowserCaseContent }>()
const emit = defineEmits<{ notify: [message: string] }>()
</script>

<template>
  <button class="case-card browser-card" type="button" :aria-label="`${study.title} — кейс скоро появится`" @click="emit('notify', `${study.title} — кейс скоро появится.`)">
    <span class="browser-card__surface" data-nav-backdrop>
      <img class="browser-card__preview" data-nav-backdrop-ignore :src="study.preview.src" :width="study.preview.width" :height="study.preview.height" :alt="study.preview.alt" loading="lazy" />
      <span class="browser-card__copy">
        <img class="browser-card__soon" src="/images/859-7027-imgFrame2147237444.svg" width="92" height="36" alt="Скоро" loading="lazy" />
        <span class="browser-card__title">{{ study.title }}</span>
        <span class="browser-card__description">{{ study.description }}</span>
      </span>
    </span>
  </button>
</template>

<style scoped>
.browser-card { grid-column: 1 / -1; aspect-ratio: 933 / 586; margin-inline-end: 6px; text-align: start; }
.browser-card__surface { position: absolute; inset: 0; background: #f4f4f5; mask: url('/images/859-7026-imgShape.svg') center / 100% 100% no-repeat; }
.browser-card__surface::before { content: ''; position: absolute; inset: 0; background: url('/images/cases/featured-card-fill.svg') center / 100% 100% no-repeat; opacity: 0; transition: opacity 300ms ease-out; }
.browser-card:is(:hover, :focus-visible) .browser-card__surface::before { opacity: 1; }
/* Figma exports the visible half of the browser at 2x; the card's mask supplies the outer crop. */
.browser-card__preview { position: absolute; z-index: 2; top: 7.6024%; left: 50%; width: 50%; height: auto; pointer-events: none; }
.browser-card__copy { position: absolute; z-index: 3; left: 8.788853%; bottom: 14.85%; width: 36.655949%; display: grid; gap: 1.715cqw; color: var(--text-body); transition: color 300ms ease-out; }
.browser-card__soon { display: block; width: 9.8617cqw; height: auto; margin-block-end: 0.8575cqw; transition: filter 300ms ease-out; }
.browser-card__title { font-size: 3.43cqw; font-weight: 700; line-height: 1.19; }
.browser-card__description { font-size: 2.572cqw; font-weight: 500; line-height: 1.21; }
.browser-card:is(:hover, :focus-visible) .browser-card__copy { color: white; }
.browser-card:is(:hover, :focus-visible) .browser-card__soon { filter: brightness(0) invert(1); }
@media (max-width: 550px) {
  .browser-card { aspect-ratio: 0.75; margin: 0; border-radius: 48px; overflow: hidden; }
  .browser-card__surface { mask: none; }
  .browser-card__preview { top: 52%; left: 30%; width: 70%; }
  .browser-card__copy { top: 7%; bottom: auto; left: 8%; width: 84%; gap: 12px; }
  .browser-card__soon { width: 24cqw; margin-block-end: 0; }
  .browser-card__title { font-size: 8cqw; }
  .browser-card__description { font-size: 5.8cqw; }
}
</style>
