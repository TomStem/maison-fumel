<script setup lang="ts">
import { BookOpen, ExternalLink } from '@lucide/vue';

defineOptions({
  name: 'AreaPage',
});

const paragraphs = useParagraphs();
const intro = computed(() => paragraphs('page.area.info-card.the-area.content'));

const websites = [
  {
    name: 'Tourist Office Fumel-Vallée du Lot',
    href: 'https://www.france-voyage.com/cities-towns/fumel-16500/tourist-office-fumel-vallee-lot-7059.htm',
  },
  {
    name: 'Guide du Lot-et-Garonne',
    href: 'https://www.guide-du-lot-et-garonne.com/en/tourism/discover/towns-and-villages/fumel-266/fumel-1133.html',
  },
  {
    name: 'France-Voyage',
    href: 'https://www.france-voyage.com/tourism/fumel-commune-16500.htm',
  },
];

const places = [
  { key: 'chateau-de-bonaguil', image: '/images/region/22-bonaguil.jpg', badge: true },
  { key: 'monpazier', image: '/images/region/monzapier.png' },
  { key: 'chateau-de-biron', image: '/images/region/biron.png' },
  { key: 'rocamadour', image: '/images/region/roca.png' },
  { key: 'gouffre-de-padirac', image: '/images/region/gouffre.png' },
];
</script>

<template>
  <div>
    <PageHeader
      :title="$t('navigation.area')"
      :images="[
        { src: '/images/region/20-fumel-en-lot.jpg' },
        { src: '/images/region/31-cahors.jpg' },
      ]"
    >
      <p v-for="paragraph in intro.slice(0, 2)" :key="paragraph">
        {{ paragraph }}
      </p>
    </PageHeader>

    <PageContainer>
      <InfoCard
        first
        image-position="left"
        :images="[
          { src: '/images/region/25-pujols.jpg' },
          { src: '/images/region/30-nerac.jpg' },
        ]"
      >
        <p v-for="paragraph in intro.slice(2, 4)" :key="paragraph">
          {{ paragraph }}
        </p>
      </InfoCard>

      <ContentBlock>
        <div class="mt-3.5 grid grid-cols-1 gap-4 tablet-pt:grid-cols-2">
          <div class="min-w-0 rounded-card border border-stone bg-white p-[18px]">
            <h2
              class="mb-2.5 font-serif text-[19px] font-semibold leading-[1.15] text-ink"
            >
              {{ $t('page.area.info-card.the-area.links-header') }}
            </h2>

            <a
              v-for="website in websites"
              :key="website.name"
              :href="website.href"
              target="_blank"
              rel="noopener"
              class="flex items-center justify-between gap-3 border-b border-hairline py-[11px] font-semibold text-ink hover:underline"
            >
              {{ website.name }}
              <ExternalLink class="h-[18px] w-[18px] flex-none" aria-hidden="true" />
            </a>
          </div>

          <div class="flex min-w-0 flex-col items-center justify-center p-[18px] text-center">
            <span
              class="inline-grid h-[38px] w-[38px] flex-none place-items-center rounded-full bg-ice text-ink"
            >
              <BookOpen class="h-5 w-5" aria-hidden="true" />
            </span>

            <p class="mx-auto my-2 max-w-[340px] font-serif text-[19px] font-medium leading-normal text-ink">
              {{ $t('page.area.info-card.the-area.footer') }}
            </p>
          </div>
        </div>
      </ContentBlock>

      <ContentBlock>
        <div class="grid grid-cols-1 gap-[22px] tablet-pt:auto-rows-fr">
          <article
            v-for="(place, index) in places"
            :key="place.key"
            class="relative grid min-w-0 items-center rounded-card border border-stone bg-white p-[9px] shadow-card"
            :class="
              index % 2
                ? 'tablet-pt:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]'
                : 'tablet-pt:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]'
            "
          >
            <span
              v-if="place.badge"
              class="absolute left-[18px] top-[18px] rounded-full bg-butter px-3 py-[5px] text-xs font-bold text-ink"
            >
              {{ $t(`page.area.info-card.${place.key}.badge`) }}
            </span>

            <img
              :src="place.image"
              alt=""
              loading="lazy"
              class="h-[180px] w-full rounded-lg object-cover tablet-pt:h-full tablet-pt:min-h-[210px]"
              :class="index % 2 ? 'tablet-pt:order-2' : ''"
            >

            <div class="px-2.5 pb-1 pt-3.5 tablet-pt:px-[22px] tablet-pt:py-2">
              <h2 class="font-serif text-[19px] font-semibold leading-[1.15] text-ink">
                {{ $t(`page.area.info-card.${place.key}.header`) }}
              </h2>

              <p class="my-2">
                {{ $t(`page.area.info-card.${place.key}.content`) }}
              </p>
            </div>
          </article>
        </div>
      </ContentBlock>
    </PageContainer>
  </div>
</template>
