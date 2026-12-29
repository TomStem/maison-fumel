<script setup lang="ts">
defineOptions({
  name: 'SectionTitle',
});

interface Props {
  tag?: 'h1' | 'h2' | 'h3';
}

withDefaults(defineProps<Props>(), {
  tag: 'h2',
});
</script>

<template>
  <component
    :is="tag"
    class="font-serif text-[26px] font-semibold leading-[1.15] text-ink"
  >
    <slot />
  </component>
</template>
