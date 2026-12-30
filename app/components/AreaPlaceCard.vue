<script setup lang="ts">
import { MapPin } from '@lucide/vue';
import routeData from '~/data/routes.json';

defineOptions({
  name: 'AreaPlaceCard',
});

type Route = { minutes: number; km: number; sights: { name: string }[] };

interface Props {
  placeKey: string;
  image: string;
  selected: boolean;
}

const props = defineProps<Props>();
const emit = defineEmits<{ select: [key: string] }>();

const { t } = useI18n();
const route = (routeData as unknown as Record<string, Route>)[props.placeKey]!;

// "1 u 52 min" (nl) / "1 h 52 min" (gb, fr)
const duration = computed(() => {
  const { minutes } = route;
  if (minutes < 60) return `${minutes} min`;
  const hours = `${Math.floor(minutes / 60)} ${t('page.area.map.hour')}`;
  return minutes % 60 ? `${hours} ${minutes % 60} min` : hours;
});

const sights = computed(() =>
  route.sights.length
    ? t('page.area.map.on-the-way', { places: route.sights.map(sight => sight.name).join(', ') })
    : '',
);
</script>

<template>
  <article
    class="min-w-0 scroll-mt-[calc(58px+37svh+16px)] cursor-pointer overflow-hidden rounded-card border bg-white p-[9px] shadow-card transition-colors tablet-ls:scroll-mt-[96px]"
    :class="selected ? 'border-ink ring-1 ring-ink' : 'border-stone'"
    :aria-current="selected ? 'true' : undefined"
    @click="emit('select', placeKey)"
  >
    <div class="relative">
      <img
        :src="image"
        alt=""
        loading="lazy"
        class="aspect-[3/2] w-full rounded-lg object-cover tablet-pt:aspect-[2/1] tablet-ls:aspect-[3/2]"
      >
      <span
        class="absolute left-3 top-3 rounded-full bg-butter px-3 py-[5px] text-xs font-bold text-ink shadow-card"
      >
        ± {{ duration }} · {{ route.km }} km
      </span>
    </div>

    <div class="px-2.5 pb-2 pt-3.5">
      <h2 class="font-serif text-[19px] font-semibold leading-[1.15] text-ink">
        <button
          type="button"
          class="inline-flex items-start gap-2 text-left hover:underline"
          :aria-pressed="selected"
          @click.stop="emit('select', placeKey)"
        >
          <MapPin class="mt-px h-[18px] w-[18px] flex-none" aria-hidden="true" />
          {{ $t(`page.area.info-card.${placeKey}.header`) }}
        </button>
      </h2>

      <p class="my-2">
        {{ $t(`page.area.info-card.${placeKey}.content`) }}
      </p>

      <p v-if="sights" class="text-sm text-muted">
        {{ sights }}
      </p>
    </div>
  </article>
</template>
