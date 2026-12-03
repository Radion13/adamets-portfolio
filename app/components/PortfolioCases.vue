<script setup lang="ts">
import type CaseSheet from './CaseSheet.vue'
import {
  alfaBank, alfaFeaturedCase, alfaUpcomingCases,
  codecraft, codecraftCases,
  eurasianBank, eurasianFeaturedCase, upcomingCases,
  otherProjects, otherProjectCases,
} from '~/data/portfolio'

const emit = defineEmits<{ notify: [message: string] }>()
const caseSheet = useTemplateRef<InstanceType<typeof CaseSheet>>('caseSheet')
</script>

<template>
  <section id="cases" class="cases" aria-label="Кейсы">
    <SectionHeading title="Кейсы" icon="cases" />
    <CompanyCaseStudy :company="eurasianBank">
      <div class="case-grid">
        <FeaturedCase :study="eurasianFeaturedCase" @open="caseSheet?.open($event)" />
        <MiniCaseCard v-for="item in upcomingCases" :key="item.title" :title="item.title" :artwork="item.artwork" @notify="emit('notify', $event)" />
      </div>
    </CompanyCaseStudy>
    <div class="company-divider hand-divider" aria-hidden="true" />
    <CompanyCaseStudy :company="alfaBank">
      <div class="case-grid case-grid--following">
        <FeaturedCase :study="alfaFeaturedCase" @open="caseSheet?.open($event)" />
        <MiniCaseCard v-for="item in alfaUpcomingCases" :key="item.title" :title="item.title" :artwork="item.artwork" :phone="item.phone" @notify="emit('notify', $event)" />
      </div>
    </CompanyCaseStudy>
    <div class="company-divider hand-divider" aria-hidden="true" />
    <CompanyCaseStudy :company="codecraft">
      <div class="case-grid case-grid--following">
        <BrowserCaseCard v-for="study in codecraftCases" :key="study.id" :study="study" @open="caseSheet?.open($event)" />
      </div>
    </CompanyCaseStudy>
    <div class="company-divider hand-divider" aria-hidden="true" />
    <CompanyCaseStudy :company="otherProjects">
      <div class="case-grid case-grid--following">
        <MiniCaseCard v-for="item in otherProjectCases" :key="item.title" :title="item.title" :artwork="item.artwork" :phone="item.phone" @notify="emit('notify', $event)" />
      </div>
    </CompanyCaseStudy>
    <CaseSheet ref="caseSheet" />
  </section>
</template>

<style scoped>
.cases { margin-block-start: 168px; scroll-margin-block-start: 40px; }
.case-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px 16px; padding-block-start: 41px; min-inline-size: 0; }
.case-grid--following { padding-block-start: 0; }
.company-divider { margin-block: 44.5px; }
.company-divider + :deep(.company-case-study) { margin-block-start: 0; }
@media (max-width: 850px) {
  .cases { margin-block-start: 104px; }
  .case-grid { padding: 0; gap: 24px 16px; }
}
@media (max-width: 550px) {
  .cases { margin-block-start: 80px; }
  .case-grid { grid-template-columns: 1fr; gap: 24px; }
}
</style>
