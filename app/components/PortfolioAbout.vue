<template>
  <section id="about" class="about" aria-labelledby="about-title">
    <div class="hand-divider" aria-hidden="true" />
    <div class="about-content">
      <SectionHeading title="Кто я?" icon="about" title-id="about-title" />
      <div class="about-story">
        <img class="about-collage" src="/images/about-collage.png" width="934" height="1357" alt="Мои увлечения и близкие: путешествия в горы, семья, видеоигры и LEGO" loading="lazy" />
        <div class="about-copy">
          <p>Продуктовый дизайнер уже 9&nbsp;лет. Начинал с&nbsp;логотипов и&nbsp;фирменных стилей, а&nbsp;со&nbsp;временем пришёл к&nbsp;тому, что интересовало меня с&nbsp;самого начала, созданию интерфейсов и&nbsp;цифровых продуктов.</p>
          <p>Люблю покопаться в&nbsp;сложных задачах, в&nbsp;которых нужно разобраться, попробовать найти простое решение и&nbsp;сделать жизнь пользователя удобнее. Думаю, что хороший дизайн рождается не&nbsp;только в&nbsp;Figma, но&nbsp;и&nbsp;в&nbsp;обсуждениях, исследованиях и&nbsp;совместной работе с&nbsp;командой.</p>
          <p>Вне&nbsp;работы я муж, папа, любитель путешествий, видеоигр, книг и&nbsp;LEGO. А&nbsp;ещё понемногу разбираюсь в&nbsp;разработке и&nbsp;пробую создавать собственные продукты.</p>
          <p>Ну&nbsp;и&nbsp;мне просто нравится разбираться в&nbsp;том, как всё устроено, и&nbsp;придумывать, как сделать это лучше</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about { margin-block-start: 168px; scroll-margin-block-start: 32px; }
.about-content { padding-block-start: 97px; }
.about-story { display: grid; grid-template-columns: minmax(0, 538fr) minmax(0, 878fr); align-items: start; margin-block-start: 64px; }
.about-collage { display: block; inline-size: 86.8%; max-inline-size: 467px; block-size: auto; margin-inline-start: 4.75%; margin-block-start: -110px; }
.about-copy { max-inline-size: 785px; color: var(--text-secondary); font: 500 24px/1.21 var(--font-body); }
.about-copy p + p { margin-block-start: 24px; }
@media (max-width: 850px) {
  .about { margin-block-start: 80px; }
  .about-content { padding-block-start: 65px; }
  .about-story { grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); gap: 24px; margin-block-start: 48px; }
  .about-collage { inline-size: 100%; margin: 0; }
  .about-copy { font-size: 22px; }
}
@media (max-width: 550px) {
  .about { margin-block-start: 64px; }
  .about-content { padding-block-start: 49px; }
  .about-story { grid-template-columns: 1fr; gap: 32px; margin-block-start: 32px; }
  .about-collage { inline-size: min(100%, 300px); margin-inline: auto; }
  .about-copy { font-size: 23px; }
}
</style>
