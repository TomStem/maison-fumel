<script setup lang="ts">
import { Search } from '@lucide/vue';

defineOptions({
  name: 'ZoomImage',
});

interface Props {
  src: string;
}

defineProps<Props>();
</script>

<!-- Zooms when the surrounding `group` element is hovered or focused -->
<template>
  <span
    class="relative isolate block h-full w-full overflow-hidden rounded-card"
    data-lightbox-area
  >
    <img
      :src="src"
      loading="lazy"
      alt=""
      class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 group-focus-visible:scale-110"
    >

    <span
      class="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
      aria-hidden="true"
    >
      <Search class="h-8 w-8 scale-90 text-white transition-transform group-hover:scale-100 group-focus-visible:scale-100" />
    </span>
  </span>
</template>
