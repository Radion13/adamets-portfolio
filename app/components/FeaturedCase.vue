<script setup lang="ts">
import { caseArtwork, pensionArtwork } from '~/data/caseArtwork'
import type { FeaturedCaseContent } from '~/data/portfolio'

const props = defineProps<{ study: FeaturedCaseContent }>()
const emit = defineEmits<{ open: [study: FeaturedCaseContent] }>()

const artwork = computed(() => props.study.id === 'pension' ? pensionArtwork : caseArtwork.featured)
// Reveal from the left edge toward the phone on the right.
const orderedDoodles = computed(() => [...artwork.value.doodles].sort((left, right) => left.hover[0] - right.hover[0]))
</script>

<template>
  <button class="case-card featured-card" :class="`featured-card--${study.id}`" type="button" aria-haspopup="dialog" :aria-label="`Посмотреть кейс: ${study.title}`" @click="emit('open', study)">
    <span class="featured-surface" data-nav-backdrop>
      <CaseDoodle v-for="(doodle, index) in orderedDoodles" :key="doodle.node" :doodle="doodle" :canvas="artwork.size" :enter-delay="index * 140" />
      <img class="featured-phone" data-nav-backdrop-ignore :src="study.phone.src" :width="study.phone.width" :height="study.phone.height" :alt="study.phone.alt" loading="lazy" />
      <span class="feature-copy">
        <span class="feature-title">{{ study.title }}</span>
        <span class="feature-description">{{ study.description }}</span>
      </span>
    </span>
  </button>
</template>

<style scoped>
.featured-card { --card-motion-duration: 300ms; --card-motion-easing: ease-out; --feature-gap: 90px; grid-column: 1 / -1; aspect-ratio: 933 / 586; margin-inline-end: 6px; }
.featured-surface { position: absolute; inset: 0; background: #f4f4f5; mask: url('/images/859-7026-imgShape.svg') center / 100% 100% no-repeat; }
.featured-surface::before { content: ''; position: absolute; inset: 0; background: url('/images/cases/featured-card-fill.svg') center / 100% 100% no-repeat; opacity: 0; transition: opacity var(--card-motion-duration) var(--card-motion-easing); }
.featured-card:is(:hover, :focus-visible) .featured-surface::before { opacity: 1; }
.featured-card:is(:hover, :focus-visible) .feature-copy { color: white; }
.featured-card :deep(.case-doodle) { opacity: 0; transition-property: transform, opacity; }
.featured-card:is(:hover, :focus-visible) :deep(.case-doodle) { opacity: 1; }
.featured-card--pension :deep(.case-doodle img) { filter: brightness(0) invert(1); }
/* Figma: copy ends at x=424, phone frame starts at x=514 on a 933px canvas.
   The exported phone includes 2.41px of side buttons before its frame. */
.featured-phone { position: absolute; z-index: 2; top: 12.97%; left: calc(45.444802% + var(--feature-gap) - 0.258307%); width: 35.74%; height: auto; pointer-events: none; }
.feature-copy { position: absolute; z-index: 3; top: 63.65%; left: 8.788853%; width: 36.655949%; display: grid; gap: 1.71cqw; text-align: start; color: var(--text-body); transition: color 300ms ease-out; }
.featured-card--pension .feature-copy { top: 60.07%; }
.feature-title { font-size: 3.43cqw; font-weight: 700; line-height: 1.19; }
.feature-description { font-size: 2.572cqw; line-height: 1.21; font-weight: 500; }
@container (max-width: 650px) {
  .featured-phone { --feature-gap: 9.646302cqw; }
}
@media (max-width: 550px) {
  .featured-card { aspect-ratio: 0.75; margin: 0; border-radius: 48px; overflow: hidden; }
  .featured-card :deep(.case-doodle) { top: 42%; }
  /* Keep all four pension illustrations in the free column beside the phone. */
  .featured-card.featured-card--pension :deep(.case-doodle) { transform: none; }
  .featured-card--pension :deep(.case-doodle img) { left: 18%; top: 14%; width: calc(var(--doodle-width) * 1.65); transform: translate(calc(-50% + 18px), -50%) scale(0.75); }
  .featured-card--pension:is(:hover, :focus-visible) :deep(.case-doodle img) { transform: translate(-50%, -50%) scale(1); }
  .featured-card--pension :deep([data-doodle='pill'] img) { top: 38%; }
  .featured-card--pension :deep([data-doodle='Gift'] img) { top: 62%; }
  .featured-card--pension :deep([data-doodle='Wallet'] img) { top: 86%; }
  .featured-surface { mask: none; }
  .featured-phone { width: 64%; left: 35%; top: 42%; }
  .feature-copy { top: 8%; left: 8%; width: 82%; gap: 12px; }
  .featured-card--pension .feature-copy { top: 8%; }
  .feature-title { font-size: 8cqw; }
  .feature-description { font-size: 5.8cqw; }
}
</style>
