<script setup lang="ts">
defineOptions({
  name: 'ContentBlock',
});

interface Props {
  card?: boolean;
  /** First block under the page divider: the divider already provides the space above. */
  first?: boolean;
}

withDefaults(defineProps<Props>(), {
  card: false,
  first: false,
});
</script>

<template>
  <section
    class="py-8"
    :class="[
      card ? 'rounded-card bg-white px-7 shadow-card' : '',
      first ? 'mt-0' : 'my-2.5 tablet-pt:my-4',
      first && !card ? 'pt-0' : '',
      first ? 'mb-2.5 tablet-pt:mb-4' : '',
    ]"
  >
    <slot />
  </section>
</template>
