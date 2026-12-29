<script setup lang="ts">
defineOptions({
  name: 'SectionDivider',
});
</script>

<template>
  <div
    class="flex items-center justify-center gap-3 px-5 py-7 tablet-pt:gap-[18px] tablet-pt:px-7 tablet-pt:py-10"
    aria-hidden="true"
  >
    <span class="h-0.5 flex-[0_1_240px] rounded-sm bg-shutter" />
    <img
      src="/images/brand/mark.png"
      alt=""
      class="block h-[30px] w-auto flex-none tablet-pt:h-[38px]"
    >
    <span class="h-0.5 flex-[0_1_240px] rounded-sm bg-shutter" />
  </div>
</template>
