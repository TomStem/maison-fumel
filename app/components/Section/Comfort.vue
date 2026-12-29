<script setup lang="ts">
defineOptions({
  name: 'ComfortSection',
});

const cards = [
  { image: '/images/huis/3-voorzijde-vanaf-pad-halverwege.webp', key: '1' },
  { image: '/images/huis/5-zwembad-met-achterkant-huis.webp', key: '2' },
  { image: '/images/huis/10-terras-met-meubilair.webp', key: '3' },
  { image: '/images/region/31-cahors.jpg', key: '4' },
  { image: '/images/region/biron.png', key: '5' },
  { image: '/images/brand/activities.svg', key: '6' },
];

const comfortLists = [
  [
    'page.home.comfort-amenities.list.private-pool',
    'page.home.comfort-amenities.list.poolhouse-kitchen',
    'page.home.comfort-amenities.list.badrooms',
    'page.home.comfort-amenities.list.bathrooms',
    'page.home.comfort-amenities.list.kitchen',
  ],
  [
    'page.home.comfort-amenities.list.bbq-kitchen',
    'page.home.comfort-amenities.list.terraces',
    'page.home.comfort-amenities.list.terrain',
    'page.home.comfort-amenities.list.parking',
    'page.home.comfort-amenities.list.location',
  ],
];
</script>

<template>
  <ContentBlock>
    <SectionTitle>{{ $t('page.home.comfort-amenities.header') }}</SectionTitle>

    <p class="my-2">{{ $t('page.home.comfort-amenities.sub-header') }}</p>

    <div class="mb-7 mt-6 grid auto-rows-fr grid-cols-2 gap-3 tablet-pt:grid-cols-3 tablet-pt:gap-6">
      <figure
        v-for="card in cards"
        :key="card.key"
        class="relative m-0 -rotate-[1.6deg] bg-white px-1.5 pb-2.5 pt-1.5 text-center shadow-photo before:absolute before:-top-2.5 before:left-1/2 before:-ml-[39px] before:h-5 before:w-[78px] before:-rotate-3 before:bg-shutter/60 even:rotate-[1.6deg] tablet-pt:px-[9px] tablet-pt:pb-3.5 tablet-pt:pt-[9px]"
      >
        <img
          :src="card.image"
          alt=""
          loading="lazy"
          class="block aspect-[4/3] w-full object-cover"
        >

        <figcaption
          class="px-0 pt-2 font-serif text-[13px] leading-[1.35] text-ink hyphens-auto tablet-pt:px-1 tablet-pt:pt-3 tablet-pt:text-[17px]"
        >
          {{ $t(`page.home.comfort-amenities.circle.${card.key}`, { newline: ' ' }) }}
        </figcaption>
      </figure>
    </div>

    <div class="grid grid-cols-1 gap-3 tablet-pt:grid-cols-2 tablet-pt:gap-4">
      <ul
        v-for="(list, index) in comfortLists"
        :key="index"
        class="m-0 min-w-0 list-none rounded-card border border-stone bg-white px-5 py-1.5 text-[13px]"
      >
        <li
          v-for="item in list"
          :key="item"
          class="border-t border-butter-line py-2 before:mr-2 before:font-bold before:text-shutter before:content-['✓'] first:border-t-0"
        >
          {{ $t(item) }}
        </li>
      </ul>
    </div>

    <p class="mb-2 mt-[22px] text-center">
      <AppButton to="/book-now" variant="white">
        {{ $t('navigation.book-now') }}
      </AppButton>
    </p>
  </ContentBlock>
</template>
