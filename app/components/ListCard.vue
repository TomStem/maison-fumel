<script setup lang="ts">
import type { Component } from 'vue';

defineOptions({
  name: 'ListCard',
});

interface Props {
  title: string;
  icon: Component;
  blue?: boolean;
}

withDefaults(defineProps<Props>(), {
  blue: false,
});
</script>

<template>
  <div
    class="min-w-0 rounded-card border p-[18px]"
    :class="blue ? 'border-shutter bg-shutter' : 'border-stone bg-white'"
  >
    <h3
      class="mb-2.5 flex items-center gap-2.5 font-serif text-[19px] font-semibold leading-[1.15] text-ink"
    >
      <span
        class="inline-grid h-[38px] w-[38px] flex-none place-items-center rounded-full bg-ice text-ink"
      >
        <component :is="icon" class="h-5 w-5" aria-hidden="true" />
      </span>
      {{ title }}
    </h3>

    <slot />
  </div>
</template>
