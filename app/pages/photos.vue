<script setup lang="ts">
defineOptions({
  name: 'PhotosPage',
});

const { t } = useI18n();
const { toPhoto, open } = usePhotoLightbox();

const selectedCategory = ref('outside-pool');

const categories = [
  { id: 'outside-pool', name: 'page.photos.categories.outside-pool' },
  { id: 'living-space', name: 'page.photos.categories.living-space' },
  { id: 'kitchen', name: 'page.photos.categories.kitchen' },
  { id: 'bedrooms', name: 'page.photos.categories.bedrooms' },
  { id: 'bathrooms', name: 'page.photos.categories.bathrooms' },
  { id: 'poolhouse', name: 'page.photos.categories.poolhouse' },
  { id: 'area', name: 'page.photos.categories.area' },
];

const images = [
  {
    category: 'outside-pool',
    src: '/images/huis/1-zwembad-en-achterkant-huis.webp',
  },
  {
    category: 'outside-pool',
    src: '/images/huis/2-voorzijde-vanaf-pad.webp',
  },
  {
    category: 'outside-pool',
    src: '/images/huis/3-voorzijde-vanaf-pad-halverwege.webp',
  },
  {
    category: 'outside-pool',
    src: '/images/huis/5-zwembad-met-achterkant-huis.webp',
  },
  {
    category: 'outside-pool',
    src: '/images/huis/6-zwembad-met-achterkant-huis.webp',
  },
  {
    category: 'outside-pool',
    src: '/images/huis/7-achterzijde-met-terrassen.webp',
  },
  {
    category: 'outside-pool',
    src: '/images/huis/8-achterzijde-pad-zwembad.webp',
  },
  {
    category: 'outside-pool',
    src: '/images/huis/9-terras-zicht-op-zwembad.webp',
  },
  {
    category: 'outside-pool',
    src: '/images/huis/10-terras-met-meubilair.webp',
  },
  {
    category: 'outside-pool',
    src: '/images/huis/11-zwembad-vanaf-huis-gezien.webp',
  },
  {
    category: 'outside-pool',
    src: '/images/huis/34-1-achtertuin.webp',
  },
  {
    category: 'outside-pool',
    src: '/images/huis/36-laadunit-ev.webp',
  },
  {
    category: 'living-space',
    src: '/images/huis/15-entree-eetkamer.webp',
  },
  {
    category: 'living-space',
    src: '/images/huis/16-woonkamer-boven.webp',
  },
  {
    category: 'living-space',
    src: '/images/huis/17-woonkamer-boven-eetkamer.webp',
  },
  {
    category: 'living-space',
    src: '/images/huis/18-woonkamer-beneden.webp',
  },
  {
    category: 'living-space',
    src: '/images/huis/19-woonkamer-beneden-stoelen.webp',
  },
  {
    category: 'kitchen',
    src: '/images/huis/12-keuken.webp',
  },
  {
    category: 'kitchen',
    src: '/images/huis/13-keuken.webp',
  },
  {
    category: 'kitchen',
    src: '/images/huis/14-keuken.webp',
  },
  {
    category: 'bedrooms',
    src: '/images/huis/20-slaapkamer-bg.webp',
  },
  {
    category: 'bedrooms',
    src: '/images/huis/21-slaapkamer-bg.webp',
  },
  {
    category: 'bedrooms',
    src: '/images/huis/24-slaapkamer-1-verdieping-voorzijde.webp',
  },
  {
    category: 'bedrooms',
    src: '/images/huis/25-slaapkamer-1-verdieping-voorzijde.webp',
  },
  {
    category: 'bedrooms',
    src: '/images/huis/27-slaapkamer-2-verdieping-voorzijde-oud.webp',
  },
  {
    category: 'bedrooms',
    src: '/images/huis/28-slaapkamer-3-achterzijde.webp',
  },
  {
    category: 'bedrooms',
    src: '/images/huis/29-slaapkamer-3-achterzijde.webp',
  },
  {
    category: 'bedrooms',
    src: '/images/huis/31-slaapkamer-3-achterzijde.webp',
  },
  {
    category: 'bathrooms',
    src: '/images/huis/23-badkamer-ensuite-bg.webp',
  },
  {
    category: 'bathrooms',
    src: '/images/huis/32-badkamer-verdieping.webp',
  },
  {
    category: 'bathrooms',
    src: '/images/huis/33-badkamer-verdieping.webp',
  },
  {
    category: 'poolhouse',
    src: '/images/huis/40-poolhouse.webp',
  },
  {
    category: 'poolhouse',
    src: '/images/huis/41-poolhouse-binnen-1.webp',
  },
  {
    category: 'poolhouse',
    src: '/images/huis/42-poolhouse-binnen-2.webp',
  },
  {
    category: 'poolhouse',
    src: '/images/huis/43-poolhouse-bbq.webp',
  },
  {
    caption: 'Fumel en Lot',
    category: 'area',
    src: '/images/region/20-fumel-en-lot.jpg',
  },
  {
    caption: 'Villeneuve sur Lot',
    category: 'area',
    src: '/images/region/21-villeneuve-sur-lot.jpg',
  },
  {
    caption: 'Bonaguil',
    category: 'area',
    src: '/images/region/22-bonaguil.jpg',
  },
  {
    caption: 'Allemans du Dropt',
    category: 'area',
    src: '/images/region/23-allemans-du-dropt.jpg',
  },
  {
    caption: "Penne d'Agenais",
    category: 'area',
    src: '/images/region/24-penne-d-agenais.jpg',
  },
  {
    caption: 'Pujols',
    category: 'area',
    src: '/images/region/25-pujols.jpg',
  },
  {
    caption: 'Agen',
    category: 'area',
    src: '/images/region/26-agen.jpg',
  },
  {
    caption: 'Château de Gavaudun',
    category: 'area',
    src: '/images/region/27-chateau-de-gavaudun.jpg',
  },
  {
    caption: 'Villereal',
    category: 'area',
    src: '/images/region/28-villereal.jpg',
  },
  {
    caption: 'Moulin des Tours',
    category: 'area',
    src: '/images/region/29-moulin-des-tours.jpg',
  },
  {
    caption: 'Nerac',
    category: 'area',
    src: '/images/region/30-nerac.jpg',
  },
  {
    caption: 'Cahors',
    category: 'area',
    src: '/images/region/31-cahors.jpg',
  },
];

const counts = computed(() =>
  Object.fromEntries(
    categories.map((cat) => [cat.id, images.filter((img) => img.category === cat.id).length]),
  ),
);

const filteredPhotos = computed(() =>
  images
    .filter((img) => img.category === selectedCategory.value)
    .map((img) => toPhoto(img.src, img.caption)),
);

const grid = ref<HTMLElement | null>(null);

const categoryLabel = (id: string, name: string) => `${t(name)} (${counts.value[id]})`;

function openLightbox(index: number) {
  if (!grid.value) return;
  open(filteredPhotos.value, index, grid.value, {
    items: categories.map((cat) => ({ id: cat.id, label: categoryLabel(cat.id, cat.name) })),
    current: selectedCategory.value,
    select: async (id) => {
      selectedCategory.value = id;
      await nextTick();
      return { photos: filteredPhotos.value, root: grid.value as HTMLElement };
    },
  });
}
</script>

<template>
  <div>
    <PageHeader :title="$t('navigation.photos')" />

    <PageContainer>
      <ContentBlock first>
        <div class="mb-[18px] flex flex-wrap justify-center gap-2">
          <button
            v-for="cat in categories"
            :key="cat.id"
            type="button"
            class="rounded-full border px-[11px] py-[5px] text-xs font-semibold"
            :class="
              selectedCategory === cat.id
                ? 'border-ink bg-ink text-white'
                : 'border-shutter bg-white text-ink hover:bg-shutter/20'
            "
            :aria-pressed="selectedCategory === cat.id"
            @click="selectedCategory = cat.id"
          >
            {{ categoryLabel(cat.id, cat.name) }}
          </button>
        </div>

        <div
          v-if="filteredPhotos.length === 0"
          class="py-20 text-center text-muted"
        >
          {{ $t('page.photos.no-images') }}
        </div>

        <div v-else ref="grid" class="grid grid-cols-2 gap-2.5 tablet-pt:grid-cols-4">
          <figure
            v-for="(photo, index) in filteredPhotos"
            :key="photo.src"
            class="relative m-0 min-w-0"
            :class="index === 0 ? 'col-span-2 row-span-2' : ''"
          >
            <button
              type="button"
              data-lightbox-thumb
              class="group block h-full w-full cursor-pointer rounded-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              @click="openLightbox(index)"
            >
              <ZoomImage :src="photo.thumb" class="aspect-[4/3]" />
              <span class="sr-only">{{ photo.caption }}</span>
            </button>

            <figcaption
              v-if="selectedCategory === 'area' && photo.caption"
              class="pointer-events-none absolute bottom-2 left-2 rounded-full bg-butter px-2.5 py-[3px] text-[11px] font-semibold text-ink"
            >
              {{ photo.caption }}
            </figcaption>
          </figure>
        </div>
      </ContentBlock>
    </PageContainer>
  </div>
</template>
