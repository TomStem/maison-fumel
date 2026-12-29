<script setup lang="ts">
defineOptions({
  name: 'SectionGallery',
});

interface Props {
  images: string[];
  headerTextKey: string;
  visibleImages?: number;
  showViewAll?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  visibleImages: 4,
  showViewAll: false,
});

const { toPhoto, open } = usePhotoLightbox();
const grid = ref<HTMLElement | null>(null);
const photos = computed(() => props.images.slice(0, props.visibleImages).map((src) => toPhoto(src)));
</script>

<template>
  <ContentBlock>
    <SectionTitle>{{ $t(headerTextKey) }}</SectionTitle>

    <div
      ref="grid"
      class="mt-[18px] grid grid-cols-2 grid-rows-[200px_120px_120px] gap-2.5 tablet-pt:grid-cols-[2fr_1fr_1fr] tablet-pt:grid-rows-[190px_190px]"
    >
      <button
        v-for="(photo, index) in photos"
        :key="photo.src"
        type="button"
        data-lightbox-thumb
        class="group min-h-0 min-w-0 cursor-pointer rounded-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        :class="[
          index === 0 ? 'col-span-2 tablet-pt:col-span-1 tablet-pt:row-span-2' : '',
          index === 3 ? 'col-span-2' : '',
        ]"
        @click="grid && open(photos, index, grid)"
      >
        <ZoomImage :src="photo.thumb" />
        <span class="sr-only">{{ photo.caption }}</span>
      </button>
    </div>

    <p v-if="showViewAll" class="mb-2 mt-5 text-center">
      <AppButton to="/photos" variant="white">
        {{ $t('page.home.photos.view-all') }}
      </AppButton>
    </p>
  </ContentBlock>
</template>
