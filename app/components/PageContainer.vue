<script setup lang="ts">
defineOptions({
  name: 'PageContainer',
});
</script>

<template>
  <div class="mx-auto w-full max-w-[1120px] px-2.5 tablet-pt:px-4">
    <slot />
  </div>
</template>
