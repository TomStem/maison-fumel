<script setup lang="ts">
import {
  Users,
  BedDouble,
  Bath,
  Trees,
  CookingPot,
  Sofa,
  Wifi,
  Waves,
  CircleParking,
  CircleEllipsis,
} from '@lucide/vue';

defineOptions({
  name: 'TheHousePage',
});

const paragraphs = useParagraphs();

const levels = [
  {
    key: 'lowerLevelList',
    image: '/images/huis/20-slaapkamer-bg.webp',
    items: [
      'page.the-house.lowerLevelList.master-bedroom',
      'page.the-house.lowerLevelList.laundry',
    ],
  },
  {
    key: 'groundLevelList',
    image: '/images/huis/15-entree-eetkamer.webp',
    items: [
      'page.the-house.groundLevelList.royal-kitchen',
      'page.the-house.groundLevelList.open-dining',
      'page.the-house.groundLevelList.sitting-area',
    ],
  },
  {
    key: 'upperLevelList',
    image: '/images/huis/24-slaapkamer-1-verdieping-voorzijde.webp',
    items: [
      'page.the-house.upperLevelList.bedrooms',
      'page.the-house.upperLevelList.bathrooms',
      'page.the-house.upperLevelList.toilet',
    ],
  },
];

const poolList = [
  'page.the-house.poolList.kitchen',
  'page.the-house.poolList.shower-toilet',
  'page.the-house.poolList.plastic-tableware',
  'page.the-house.poolList.sport-play',
  'page.the-house.poolList.royal-bbq',
];

const lists = [
  {
    title: 'houseList',
    icon: Users,
    items: [
      'type',
      'private-pool',
      'poolhouse',
      'bedrooms',
      'bathrooms',
      'kitchen',
      'non-smoking',
      'bbq',
      'terraces',
      'gated-property',
      'parking',
      'location',
    ],
  },
  {
    title: 'outsideList',
    icon: Trees,
    items: [
      'poolhouse',
      'terraces',
      'kitchen-terrace',
      'rear-terrace',
      'front-veranda',
      'poolside-terrace',
      'garden',
      'bbq',
      'view',
    ],
  },
  {
    title: 'kitchenList',
    icon: CookingPot,
    items: [
      'stovetop',
      'oven',
      'fridge-freezer',
      'dishwasher',
      'microwave',
      'coffee-machine',
      'espresso-machine',
      'kettle',
      'utensils',
      'tableware',
    ],
  },
  {
    title: 'bedroomList',
    icon: BedDouble,
    items: [
      'bedroom-ground-floor',
      'bedroom1',
      'bedroom2',
      'bedroom3',
      'linens',
      'wardrobes',
      'nightstands',
      'flooring',
    ],
  },
  {
    title: 'pool2List',
    icon: Waves,
    items: ['pool', 'sunbeds', 'chairs', 'side-tables', 'parasols', 'towels'],
  },
  {
    title: 'livingRoomList',
    icon: Sofa,
    items: ['layout', 'sofas', 'loveseats', 'dining-table', 'flooring'],
  },
  {
    title: 'bathroomList',
    icon: Bath,
    items: ['modern', 'shower', 'double-sink', 'toilet', 'towels'],
  },
  {
    title: 'elseList',
    icon: CircleEllipsis,
    items: ['laundry-room', 'baby-amenities', 'no-smoking', 'entertainment'],
  },
  {
    title: 'internetTvList',
    icon: Wifi,
    items: ['wifi', 'internet', 'tv'],
  },
  {
    title: 'parkingList',
    icon: CircleParking,
    items: ['private-parking', 'ev-charging'],
  },
].map((list) => ({
  ...list,
  items: list.items.map((item) => `page.the-house.${list.title}.${item}`),
}));

const images = [
  { itemImageSrc: '/images/huis/12-keuken.webp' },
  { itemImageSrc: '/images/huis/24-slaapkamer-1-verdieping-voorzijde.webp' },
  { itemImageSrc: '/images/huis/23-badkamer-ensuite-bg.webp' },
  {
    itemImageSrc: '/images/huis/27-slaapkamer-2-verdieping-voorzijde-oud.webp',
  },
];
</script>

<template>
  <div>
    <PageHeader
      :kicker="$t('page.the-house.hero.header')"
      :title="$t('navigation.the-house')"
      :images="[
        { src: '/images/huis/2-voorzijde-vanaf-pad.webp' },
        { src: '/images/huis/19-woonkamer-beneden-stoelen.webp' },
      ]"
    >
      <p
        v-for="paragraph in paragraphs(
          'page.the-house.info-card.the-house.content',
        )"
        :key="paragraph"
      >
        {{ paragraph }}
      </p>
    </PageHeader>

    <PageContainer>
      <ContentBlock first>
        <p class="-mt-1 mx-auto mb-[22px] max-w-[680px] text-center">
          {{ $t('page.the-house.info-card.niveaus.content') }}
        </p>

        <div class="grid grid-cols-1 gap-[18px] tablet-pt:grid-cols-3">
          <article
            v-for="level in levels"
            :key="level.key"
            class="flex min-w-0 flex-col overflow-hidden rounded-card border border-stone bg-white"
          >
            <img
              :src="level.image"
              alt=""
              loading="lazy"
              class="aspect-[4/3] w-full object-cover"
            />

            <div class="px-4 pb-3.5 pt-4">
              <h3
                class="mb-2.5 font-serif text-[19px] font-semibold leading-[1.15] text-ink"
              >
                {{ $t(`page.the-house.${level.key}.header`) }}
              </h3>

              <TickList :items="level.items" />
            </div>
          </article>
        </div>

        <p class="mb-2 mt-5 text-center">
          <AppButton to="/book-now" variant="white">
            {{ $t('navigation.book-now') }}
          </AppButton>
        </p>
      </ContentBlock>

      <SectionGallery
        :images="images"
        header-text-key="page.home.photos.header"
        show-view-all
      />

      <InfoCard
        image-position="left"
        :images="[
          { src: '/images/huis/1-zwembad-en-achterkant-huis.webp' },
          { src: '/images/huis/10-terras-met-meubilair.webp' },
        ]"
      >
        <template #header>
          {{ $t('page.the-house.info-card.outside-pool.header') }}
        </template>

        <p
          v-for="paragraph in paragraphs(
            'page.the-house.info-card.outside-pool.content',
          )"
          :key="paragraph"
        >
          {{ paragraph }}
        </p>

        <TickList :items="poolList" />

        <p>{{ $t('page.the-house.info-card.outside-pool.footer') }}</p>
      </InfoCard>

      <ContentBlock>
        <div class="grid grid-cols-1 gap-4 tablet-pt:grid-cols-2">
          <ListCard
            v-for="list in lists"
            :key="list.title"
            :title="$t(`page.the-house.${list.title}.header`)"
            :icon="list.icon"
          >
            <TickList :items="list.items" />
          </ListCard>
        </div>
      </ContentBlock>
    </PageContainer>
  </div>
</template>
