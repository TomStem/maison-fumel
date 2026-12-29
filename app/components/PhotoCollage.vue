<script setup lang="ts">
defineOptions({
  name: 'PhotoCollage',
});

interface CollagePhoto {
  src: string;
  alt?: string;
}

interface Props {
  images: CollagePhoto[];
  /** Larger collage with tape, used in page headers. */
  header?: boolean;
}

withDefaults(defineProps<Props>(), {
  header: false,
});
</script>

<template>
  <div
    class="relative min-w-0"
    :class="header ? 'h-[270px] tablet-pt:h-[440px]' : 'h-[300px] tablet-pt:h-[400px]'"
  >
    <figure
      v-for="(image, index) in images.slice(0, 2)"
      :key="image.src"
      class="absolute m-0 bg-white px-[9px] pb-3.5 pt-[9px] shadow-photo"
      :class="[
        index === 0
          ? 'left-0 top-0 w-4/5 -rotate-3'
          : 'bottom-0 right-0 w-[68%] rotate-[4deg]',
        header
          ? 'before:absolute before:-top-2.5 before:left-1/2 before:-ml-[39px] before:h-5 before:w-[78px] before:-rotate-3 before:bg-shutter/65'
          : '',
      ]"
    >
      <img
        :src="image.src"
        :alt="image.alt ?? ''"
        loading="lazy"
        class="block w-full object-cover"
        :class="[
          index === 0
            ? `h-[170px] ${header ? 'tablet-pt:h-[280px]' : 'tablet-pt:h-[230px]'}`
            : `h-[120px] ${header ? 'tablet-pt:h-[200px]' : 'tablet-pt:h-[180px]'}`,
        ]"
      >
    </figure>
  </div>
</template>
