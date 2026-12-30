<script setup lang="ts">
const route = useRoute();
</script>

<template>
  <div class="min-h-screen bg-butter font-sans text-[15px] leading-normal text-copy">
    <SiteHeader />

    <main>
      <slot />
    </main>

    <SiteFooter />

    <NuxtLink
      v-if="!route.path.startsWith('/book-now')"
      to="/book-now"
      class="fixed right-0 top-1/2 z-40 bg-shutter text-white px-5 py-3 rounded-t-xl shadow-2xl font-bold tracking-wider transition-all duration-300 hover:bg-[#7a8fa8] hover:px-8 group"
      style="transform: rotate(-90deg) translateY(100%); transform-origin: bottom ri"
    >
      <div class="flex items-center gap-2">
        <!-- Optioneel: een icoontje toevoegen voor extra zichtbaarheid -->
        <span class="text-xs uppercase whitespace-nowrap">
          {{ $t('navigation.book-now') }}
        </span>
      </div>
    </NuxtLink>
  </div>
</template>
