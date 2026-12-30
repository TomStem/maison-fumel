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
  { key: 'chateau-de-bonaguil', image: '/images/region/22-bonaguil.jpg' },
  { key: 'monpazier', image: '/images/region/monzapier.png' },
  { key: 'chateau-de-biron', image: '/images/region/biron.png' },
  { key: 'rocamadour', image: '/images/region/roca.png' },
  { key: 'gouffre-de-padirac', image: '/images/region/gouffre.png' },
];

const selected = ref<string | null>(null);
const mapPane = ref<HTMLElement>();
const list = ref<HTMLElement>();

// After a click the selection stays put until the visitor scrolls again by themselves.
let locked = false;
let observer: IntersectionObserver | undefined;
let timer: ReturnType<typeof setTimeout> | undefined;
let stop: (() => void)[] = [];

const choose = (key: string | null) => {
  selected.value = key;
  locked = true;
  const card = key && list.value?.querySelector<HTMLElement>(`[data-place="${key}"]`);
  if (card && !inBand(card.getBoundingClientRect())) {
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    card.scrollIntoView({ block: 'start', behavior: smooth ? 'smooth' : 'auto' });
  }
};

// The strip of the viewport in which a card counts as "being read":
// just under the sticky map on narrow screens, around the middle next to the map on wide ones.
const band = () => {
  const height = window.innerHeight;
  if (window.matchMedia('(min-width: 1024px)').matches) return [height * 0.3, height * 0.6];
  const top = (mapPane.value?.getBoundingClientRect().bottom ?? 0) + 8;
  return [top, top + height * 0.2];
};

const inBand = (rect: DOMRect) => {
  const [top, bottom] = band() as [number, number];
  return rect.bottom > top && rect.top < bottom;
};

const sync = () => {
  if (locked || !list.value) return;
  const [top, bottom] = band() as [number, number];
  let best: string | null = null;
  let bestOverlap = 0;
  let below = true;
  for (const card of list.value.querySelectorAll<HTMLElement>('[data-place]')) {
    const rect = card.getBoundingClientRect();
    const overlap = Math.min(rect.bottom, bottom) - Math.max(rect.top, top);
    if (overlap > bestOverlap) {
      best = card.dataset.place!;
      bestOverlap = overlap;
    }
    if (rect.top <= bottom) below = false;
  }
  if (best) selected.value = best;
  else if (below) selected.value = null; // above the first card: back to the overview
};

// Debounced, so fast scrolling does not make the map jump around.
const schedule = () => {
  clearTimeout(timer);
  timer = setTimeout(sync, 200);
};

const observe = () => {
  observer?.disconnect();
  if (!list.value) return;
  const height = window.innerHeight;
  const [top, bottom] = band() as [number, number];
  observer = new IntersectionObserver(schedule, {
    rootMargin: `${-Math.round(top)}px 0px ${-Math.round(height - bottom)}px 0px`,
    threshold: [0, 0.01, 0.25, 0.5, 0.75, 1],
  });
  list.value.querySelectorAll('[data-place]').forEach(card => observer!.observe(card));
};

onMounted(() => {
  observe();
  let resizeTimer: ReturnType<typeof setTimeout>;
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(observe, 200);
  };
  const unlock = () => {
    locked = false;
  };
  const onPointerDown = (event: PointerEvent) => {
    if (event.target === document.documentElement) unlock(); // scrollbar drag
  };
  window.addEventListener('resize', onResize);
  window.addEventListener('wheel', unlock, { passive: true });
  window.addEventListener('touchmove', unlock, { passive: true });
  window.addEventListener('keydown', unlock);
  window.addEventListener('pointerdown', onPointerDown);
  stop = [
    () => clearTimeout(resizeTimer),
    () => window.removeEventListener('resize', onResize),
    () => window.removeEventListener('wheel', unlock),
    () => window.removeEventListener('touchmove', unlock),
    () => window.removeEventListener('keydown', unlock),
    () => window.removeEventListener('pointerdown', onPointerDown),
  ];
});

onBeforeUnmount(() => {
  clearTimeout(timer);
  observer?.disconnect();
  stop.forEach(fn => fn());
});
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
        <div class="flex flex-col gap-4 tablet-ls:grid tablet-ls:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] tablet-ls:gap-6">
          <!-- Narrow: sticks under the header, the cards scroll beneath. Wide: sticks next to the cards. -->
          <div
            ref="mapPane"
            class="sticky top-[58px] z-10 bg-butter pb-2 tablet-ls:top-[79px] tablet-ls:z-0 tablet-ls:col-start-2 tablet-ls:row-start-1 tablet-ls:self-start tablet-ls:bg-transparent tablet-ls:pb-0"
          >
            <AreaMap :selected="selected" @select="choose" />
          </div>

          <div ref="list" class="flex min-w-0 flex-col gap-4 tablet-ls:col-start-1 tablet-ls:row-start-1 tablet-ls:gap-6">
            <AreaPlaceCard
              v-for="place in places"
              :key="place.key"
              :data-place="place.key"
              :place-key="place.key"
              :image="place.image"
              :selected="selected === place.key"
              @select="choose"
            />
          </div>
        </div>
      </ContentBlock>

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
    </PageContainer>
  </div>
</template>
