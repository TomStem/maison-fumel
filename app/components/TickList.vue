<script setup lang="ts">
defineOptions({
  name: 'TickList',
});

defineProps<{
  /** i18n keys */
  items: string[];
  /** White ticks, for use on the blue card. */
  light?: boolean;
}>();
</script>

<template>
  <ul class="my-2 list-none p-0 text-[13px]">
    <li
      v-for="item in items"
      :key="item"
      class="relative py-1 pl-5 before:absolute before:left-0 before:font-bold before:content-['✓']"
      :class="light ? 'before:text-white' : 'before:text-shutter'"
    >
      {{ $t(item) }}
    </li>
  </ul>
</template>
