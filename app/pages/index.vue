<script setup lang="ts">
import { Users, BedDouble, Bath, Waves, Trees } from '@lucide/vue';

defineOptions({
  name: 'HomePage',
});

const images = [
  { itemImageSrc: '/images/huis/13-keuken.webp' },
  { itemImageSrc: '/images/huis/19-woonkamer-beneden-stoelen.webp' },
  { itemImageSrc: '/images/huis/20-slaapkamer-bg.webp' },
  { itemImageSrc: '/images/huis/28-slaapkamer-3-achterzijde.webp' },
];

const facts = [
  { key: 'guests', icon: Users },
  { key: 'bedrooms', icon: BedDouble },
  { key: 'bathrooms', icon: Bath },
  { key: 'pool', icon: Waves },
  { key: 'garden', icon: Trees },
];
</script>

<template>
  <div>
    <HeroBanner
      image-source-url="/images/huis/1-zwembad-en-achterkant-huis.webp"
      image-alt-text-key="page.home.hero.image-description"
      header-text-key="page.home.hero.header"
      slogan-text-key="page.home.hero.slogan"
    >
      <AppButton to="/book-now">
        {{ $t('common.check-availability') }}
      </AppButton>
      <AppButton to="/photos" variant="ghost">
        {{ $t('common.all-photos') }}
      </AppButton>
    </HeroBanner>

    <div class="mx-auto max-w-[1120px] px-2 py-[18px] text-xs text-muted">
      <ul
        class="m-0 flex list-none flex-wrap justify-center gap-y-4 p-0 tablet-pt:grid tablet-pt:grid-cols-5"
      >
        <li
          v-for="(fact, index) in facts"
          :key="fact.key"
          class="min-w-0 basis-1/3 text-center tablet-pt:grid tablet-pt:basis-auto tablet-pt:grid-cols-[auto_auto] tablet-pt:content-center tablet-pt:items-center tablet-pt:justify-center tablet-pt:gap-x-3 tablet-pt:text-left"
          :class="[
            index > 0 ? 'border-l border-butter-line' : '',
            index === 3 ? 'border-l-0 tablet-pt:border-l' : '',
          ]"
        >
          <component
            :is="fact.icon"
            class="mx-auto mb-1 h-[26px] w-[26px] text-icon-blue tablet-pt:row-span-2 tablet-pt:m-0 tablet-pt:h-[34px] tablet-pt:w-[34px]"
            :stroke-width="1.5"
            aria-hidden="true"
          />
          <b class="block font-serif text-[23px] font-semibold leading-[1.15] text-ink">
            {{ $t(`page.home.facts.${fact.key}.value`) }}
          </b>
          {{ $t(`page.home.facts.${fact.key}.label`) }}
        </li>
      </ul>
    </div>

    <PageContainer>
      <InfoCard
        weighted
        :images="[
          { src: '/images/huis/3-voorzijde-vanaf-pad-halverwege.webp' },
          { src: '/images/huis/5-zwembad-met-achterkant-huis.webp' },
        ]"
      >
        <template #header>
          {{ $t('page.home.info-card.petit-wren.header') }}
        </template>

        <p>{{ $t('page.home.info-card.petit-wren.content') }}</p>
      </InfoCard>

      <InfoCard
        image-position="left"
        :images="[
          { src: '/images/regio.jpg' },
          { src: '/images/region/25-pujols.jpg' },
        ]"
      >
        <template #header>
          {{ $t('page.home.info-card.region.header') }}
        </template>

        <i18n-t keypath="page.home.info-card.region.content" tag="p">
          <template #place>
            <strong>Fumel</strong>
          </template>

          <template #region1>
            <strong>Lot-et-Garonne</strong>
          </template>

          <template #region2>
            <strong>Dordogne</strong>
          </template>

          <template #newline>
            <span class="block h-2" />
          </template>
        </i18n-t>
      </InfoCard>

      <SectionGallery
        :images="images"
        header-text-key="page.home.photos.header"
        show-view-all
      />

      <SectionComfort />
    </PageContainer>
  </div>
</template>
