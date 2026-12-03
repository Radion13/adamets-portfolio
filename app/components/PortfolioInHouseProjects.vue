<script setup lang="ts">
interface InHouseProject {
  id: string
  title: string
  description: string
  image: string
  href?: string
  soon?: boolean
}

const projects: InHouseProject[] = [
  {
    id: 'snow',
    title: 'Snow',
    description: 'Зимнее настроение\nна вашем рабочем столе',
    image: '/images/project-snow.png',
    href: 'https://snow-desktop.radionadamets.chatgpt.site/',
  },
  {
    id: 'umnya',
    title: 'Умня',
    description: 'Игры для малышей 0+',
    image: '/images/project-umnya.png',
    soon: true,
  },
  {
    id: 'idea',
    title: 'Что-то интересное',
    description: 'Идея в зачатке',
    image: '/images/project-idea.png',
  },
]
</script>

<template>
  <section id="in-house-projects" class="in-house-projects" aria-labelledby="in-house-projects-title">
    <div class="hand-divider" aria-hidden="true" />
    <div class="projects-content">
      <SectionHeading title="Собственные проекты" icon="projects" title-id="in-house-projects-title" />
      <ul class="projects-grid">
        <li v-for="project in projects" :key="project.id">
          <component
            :is="project.href ? 'a' : 'article'"
            class="case-card project-card"
            :href="project.href"
            :target="project.href ? '_blank' : undefined"
            :rel="project.href ? 'noopener noreferrer' : undefined"
            :aria-labelledby="`project-${project.id}-title`"
            :aria-describedby="`project-${project.id}-description`"
          >
            <img class="project-card__artwork" :src="project.image" width="925" height="1045" alt="" loading="lazy" />
            <h3 :id="`project-${project.id}-title`" class="project-card__title">{{ project.title }}</h3>
            <p :id="`project-${project.id}-description`" class="project-card__description">
              {{ project.description }}
              <span v-if="project.soon" class="project-card__status">Скоро</span>
            </p>
          </component>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.in-house-projects { margin-block-start: 168px; padding-block-end: 59px; scroll-margin-block-start: 32px; }
.projects-content { padding-block-start: 97px; }
.projects-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin: 48px 0 0; padding: 0; list-style: none; }
.project-card { aspect-ratio: 462 / 522; text-align: center; }
a.project-card { border-radius: 80px; text-decoration: none; }
.project-card__artwork { display: block; inline-size: 100%; block-size: auto; pointer-events: none; }
.project-card__title { position: absolute; inset-block-start: 7.6628%; inset-inline: 12px; font-size: 6.9264cqw; font-weight: 700; line-height: 1.1875; }
.project-card__description { position: absolute; inset-block-start: 17.1093%; inset-inline-start: 50%; inline-size: 66.327%; transform: translateX(-50%); white-space: pre-line; font-size: 4.65455cqw; font-weight: 500; line-height: 1.209; }
.project-card__status { position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (max-width: 1100px) {
  .projects-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px 16px; }
  .projects-grid > li:last-child { grid-column: 1 / -1; inline-size: calc((100% - 16px) / 2); justify-self: center; }
}
@media (max-width: 850px) {
  .in-house-projects { margin-block-start: 104px; padding-block-end: 32px; }
  .projects-content { padding-block-start: 65px; }
}
@media (max-width: 700px) {
  .projects-grid { grid-template-columns: 1fr; max-inline-size: 462px; margin-inline: auto; margin-block-start: 32px; }
  .projects-grid > li:last-child { grid-column: auto; inline-size: 100%; }
  .project-card__title { font-size: 8cqw; }
  .project-card__description { inline-size: 82%; font-size: 5.8cqw; }
}
@media (max-width: 550px) {
  .in-house-projects { margin-block-start: 80px; padding-block-end: 0; }
  .projects-content { padding-block-start: 49px; }
}
</style>
