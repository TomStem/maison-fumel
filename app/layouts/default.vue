<script setup>
import Dialog from 'primevue/dialog'; 

const isBookNowVisible = ref(false);
</script>

<template>
  <div class="min-h-screen bg-butter font-sans text-[15px] leading-normal text-copy">
    <SiteHeader />

    <main>
      <slot />
    </main>

    <SiteFooter />

    <button 
      class="fixed right-0 top-1/2 z-40 bg-shutter text-white px-5 py-3 rounded-t-xl shadow-2xl font-bold tracking-wider transition-all duration-300 hover:bg-[#7a8fa8] hover:px-8 group"
      style="transform: rotate(-90deg) translateY(100%); transform-origin: bottom ri"
      @click="isBookNowVisible = true;"
    >
      <div class="flex items-center gap-2">
        <!-- Optioneel: een icoontje toevoegen voor extra zichtbaarheid -->
        <span class="text-xs uppercase whitespace-nowrap">
          {{ $t('navigation.book-now') }}
        </span>
      </div>
    </button>

    <Dialog 
      v-model:visible="isBookNowVisible" 
      modal 
      :header="$t('navigation.book-now')" 
      :style="{ width: '50rem' }" 
      :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
      :draggable="false"
      :pt="{
        title: 'border-l-4 border-shutter pl-4'
      }"
    >
      <div 
        class="flex items-center gap-4 text-center flex-col-reverse desktop:flex-row"
      > 
        <div 
          class="h-[400px] desktop:h-auto p-8"
        >
          <img 
            src="/images/SudArrangeLogo.webp" 
            class="object-contain desktop:object-cover w-full h-full"
          >
        </div>

        <p>
          {{ $t('page.book-now.info-card.booking.content') }}
          
          <a href="https://sudarrange.com/property/fumel-47500-gite-le-petit-wren-maison-de-vacances-holiday-house/#request_form" class="text-shutter font-medium underline cursor-pointer" target="_blank">
              {{  $t('page.book-now.info-card.booking.link')  }}
          </a>
        </p>
      </div>
    </Dialog>
  </div>
</template>
