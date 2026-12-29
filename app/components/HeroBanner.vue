<script setup lang="ts">
defineOptions({
  name: 'HeroBanner',
});

interface Props {
  imageSourceUrl: string;
  imageAltTextKey: string;
  headerTextKey: string;
  sloganTextKey: string;
}

const props = defineProps<Props>();

const { t } = useI18n();

// Keep the last word (Zuidwest-Frankrijk) on one line.
const title = computed(() => {
  const text = t(props.headerTextKey);
  const split = text.lastIndexOf(' ');

  return { start: text.slice(0, split + 1), end: text.slice(split + 1) };
});
</script>

<template>
  <div class="relative">
    <img
      :src="imageSourceUrl"
      :alt="$t(imageAltTextKey)"
      class="block h-[520px] w-full object-cover object-[62%_center] tablet-pt:h-[580px] tablet-pt:object-[center_60%]"
    >

    <!-- Darkens only behind the text so it stays readable on the photo -->
    <div
      class="absolute inset-0 bg-[linear-gradient(to_top,rgba(12,22,40,.85),rgba(12,22,40,.6)_40%,transparent_66%)] tablet-pt:bg-[radial-gradient(85%_62%_at_0_100%,rgba(12,22,40,.82),rgba(12,22,40,.55)_55%,transparent_100%)]"
    />

    <div class="absolute inset-x-0 bottom-6">
      <div class="mx-auto max-w-[1120px] px-7 text-white">
        <p
          class="mb-1.5 text-[10px] font-bold uppercase leading-[1.6] tracking-[.2em] [text-shadow:0_1px_8px_rgba(10,20,40,.8)] tablet-pt:text-xs"
        >
          {{ $t(sloganTextKey) }}
        </p>

        <h1
          class="mb-3.5 max-w-[600px] font-serif text-[23px] font-semibold leading-[1.15] [text-shadow:0_2px_10px_rgba(10,20,40,.75)] tablet-pt:text-4xl tablet-pt:leading-[1.15]"
        >
          {{ title.start }}<span class="whitespace-nowrap">{{ title.end }}</span>
        </h1>

        <div class="flex flex-wrap gap-1.5">
          <slot />
        </div>
      </div>
    </div>
  </div>
</template>
