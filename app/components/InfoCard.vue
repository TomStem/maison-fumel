<script setup lang="ts">
defineOptions({
  name: 'InfoCard',
});

interface Props {
  images: { src: string; alt?: string }[];
  imagePosition?: 'left' | 'right';
  /** Slightly wider text column, as used by the welcome card. */
  weighted?: boolean;
  first?: boolean;
}

withDefaults(defineProps<Props>(), {
  imagePosition: 'right',
  weighted: false,
  first: false,
});
</script>

<template>
  <ContentBlock card :first="first">
    <div
      class="grid items-center gap-7 tablet-pt:grid-cols-2"
      :class="weighted ? 'tablet-pt:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] tablet-pt:gap-9' : ''"
    >
      <PhotoCollage v-if="imagePosition === 'left'" :images="images" />

      <div class="min-w-0 [&_p]:my-2">
        <SectionTitle v-if="$slots.header">
          <slot name="header" />
        </SectionTitle>

        <slot />
      </div>

      <PhotoCollage v-if="imagePosition === 'right'" :images="images" />
    </div>
  </ContentBlock>
</template>
