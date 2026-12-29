<script setup lang="ts">
import Galleria from 'primevue/galleria';
import type { Image } from '~/composables/useGallery';

defineOptions({
  name: 'SectionGallery',
});

const { isVisible, activeIndex, galleryImages, openGallery } = useGallery();

interface Props {
  images: Image[];
  headerTextKey: string;
  visibleImages?: number;
  showViewAll?: boolean;
}

withDefaults(defineProps<Props>(), {
  visibleImages: 4,
  showViewAll: false,
});
</script>

<template>
  <Galleria
    v-model:visible="isVisible"
    v-model:active-index="activeIndex"
    :value="galleryImages ? galleryImages : images"
    :num-visible="4"
    :circular="true"
    :full-screen="true"
    :show-item-navigators="true"
    :show-thumbnails="false"
  >
    <template #item="slotProps">
      <img
        :src="slotProps.item.itemImageSrc"
        alt="''"
        class="max-w-[1250px] max-h-[90vh] object-contain rounded-xl shadow-xl"
      >
    </template>
  </Galleria>

  <ContentBlock>
    <SectionTitle>{{ $t(headerTextKey) }}</SectionTitle>

    <div
      class="mt-[18px] grid grid-cols-2 grid-rows-[200px_120px_120px] gap-2.5 tablet-pt:grid-cols-[2fr_1fr_1fr] tablet-pt:grid-rows-[190px_190px]"
    >
      <button
        v-for="(img, index) in images.slice(0, visibleImages)"
        :key="index"
        type="button"
        class="group min-h-0 min-w-0 cursor-pointer rounded-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        :class="[
          index === 0 ? 'col-span-2 tablet-pt:col-span-1 tablet-pt:row-span-2' : '',
          index === 3 ? 'col-span-2' : '',
        ]"
        @click="openGallery(images, index)"
      >
        <ZoomImage :src="img.itemImageSrc" />
      </button>
    </div>

    <p v-if="showViewAll" class="mb-2 mt-5 text-center">
      <AppButton to="/photos" variant="white">
        {{ $t('page.home.photos.view-all') }}
      </AppButton>
    </p>
  </ContentBlock>
</template>
