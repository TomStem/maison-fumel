<script setup lang="ts">
defineOptions({
  name: 'PageHeader',
});

interface Props {
  title: string;
  kicker?: string;
  images?: { src: string; alt?: string }[];
}

withDefaults(defineProps<Props>(), {
  kicker: '',
  images: () => [],
});
</script>

<template>
  <div>
    <div class="mx-auto max-w-[1120px] px-4">
      <div
        v-if="images.length"
        class="grid items-center gap-[22px] pt-10 tablet-pt:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] tablet-pt:gap-9 tablet-pt:pt-[52px]"
      >
        <div class="min-w-0 tablet-pt:order-1">
          <span
            v-if="kicker"
            class="mb-1.5 block text-[10px] font-bold uppercase leading-[1.6] tracking-[.2em] text-ink tablet-pt:text-xs"
          >
            {{ kicker }}
          </span>

          <h1
            class="font-serif text-[28px] font-semibold leading-[1.15] text-ink tablet-pt:text-[38px]"
          >
            {{ title }}
          </h1>

          <div class="mt-3 [&_p]:my-2 [&>p:last-child]:-mb-1.5 tablet-pt:[&>p:last-child]:mb-0">
            <slot />
          </div>
        </div>

        <PhotoCollage
          header
          :images="images"
          class="order-first mb-[11px] tablet-pt:order-2 tablet-pt:mb-[13px]"
        />
      </div>

      <h1
        v-else
        class="-mb-[7px] pt-16 font-serif text-[30px] font-semibold leading-[1.15] text-ink tablet-pt:-mb-2 tablet-pt:pt-[98px] tablet-pt:text-[38px]"
      >
        {{ title }}
      </h1>
    </div>

    <SectionDivider />
  </div>
</template>
