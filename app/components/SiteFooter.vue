<script setup lang="ts">
import { Mail, MapPin } from '@lucide/vue';

defineOptions({
  name: 'SiteFooter',
});

const menuItems = [
  { name: 'navigation.home', path: '/' },
  { name: 'navigation.the-house', path: '/the-house' },
  { name: 'navigation.photos', path: '/photos' },
  { name: 'navigation.area', path: '/area' },
  { name: 'navigation.practical-information', path: '/practical-information' },
  { name: 'navigation.book-now', path: '/book-now' },
  { name: 'navigation.contact', path: '/contact' },
];

const headingClass =
  'mb-2.5 font-serif text-base font-semibold leading-[1.15] text-nav-text';
</script>

<template>
  <footer class="bg-shutter text-[13px] text-nav-text">
    <div class="mx-auto max-w-[1120px] px-7 pb-4 pt-[34px]">
      <div
        class="grid grid-cols-1 gap-[22px] text-center tablet-pt:grid-cols-2 tablet-pt:text-left tablet-ls:grid-cols-[minmax(0,1.3fr)_minmax(0,.95fr)_minmax(0,1.35fr)_minmax(0,1.3fr)_minmax(0,.95fr)]"
      >
        <div
          class="flex min-w-0 flex-col items-center tablet-pt:col-span-2 tablet-pt:items-start tablet-ls:col-span-1"
        >
          <NuxtLink
            to="/"
            class="grid h-[84px] w-[84px] place-items-center rounded-full border-[3px] border-shutter bg-white shadow-emblem"
            aria-label="Le Petit Wren"
          >
            <img src="/images/brand/mark.png" alt="" class="h-[54px] w-auto">
          </NuxtLink>

          <img
            src="/images/brand/wordmark.png"
            alt="Le Petit Wren"
            class="mb-2 mt-3.5 h-[15px] w-auto [filter:brightness(0)_invert(1)_drop-shadow(0_1px_2px_rgba(20,36,61,.45))]"
          >

          <p class="mb-1.5">{{ $t('footer.slogan') }}</p>

          <AppButton to="/book-now" small class="mt-2">
            {{ $t('common.check-availability') }}
          </AppButton>
        </div>

        <nav class="hidden min-w-0 tablet-pt:block" :aria-label="$t('footer.header.menu')">
          <h2 :class="headingClass">{{ $t('footer.header.menu') }}</h2>
          <ul class="m-0 list-none p-0">
            <li v-for="item in menuItems" :key="item.path" class="py-0.5">
              <NuxtLink :to="item.path" class="hover:underline">
                {{ $t(item.name) }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <div class="min-w-0">
          <h2 :class="headingClass">{{ $t('footer.header.location') }}</h2>
          <p class="mb-1.5 flex justify-center gap-2 text-left tablet-pt:justify-start">
            <MapPin class="mt-0.5 h-[17px] w-[17px] flex-none" aria-hidden="true" />
            <span>
              <b class="font-semibold">47500 Fumel</b><br>
              Department Lot-et-Garonne<br>
              Regio Nouvelle Aquitaine<br>
              Zuidwest-Frankrijk
            </span>
          </p>
        </div>

        <div class="min-w-0">
          <h2 :class="headingClass">{{ $t('footer.header.information') }}</h2>
          <p class="mb-1.5 flex justify-center gap-2 text-left tablet-pt:justify-start">
            <Mail class="mt-0.5 h-[17px] w-[17px] flex-none" aria-hidden="true" />
            <a href="mailto:info@lepetitwren.com" class="break-all font-semibold hover:underline">info@lepetitwren.com</a>
          </p>

          <h2 :class="[headingClass, 'mt-[18px]']">{{ $t('footer.header.reserve') }}</h2>
          <p class="mb-1.5 flex justify-center gap-2 text-left tablet-pt:justify-start">
            <Mail class="mt-0.5 h-[17px] w-[17px] flex-none" aria-hidden="true" />
            <a href="mailto:gestion@sudarrange.com" class="break-all font-semibold hover:underline">gestion@sudarrange.com</a>
          </p>
        </div>

        <div class="min-w-0">
          <h2 :class="headingClass">{{ $t('footer.header.weather') }}</h2>
          <WeatherWidget class="mx-auto w-fit tablet-pt:mx-0" />
        </div>
      </div>

      <div
        class="mt-[26px] flex flex-wrap justify-center gap-x-[18px] gap-y-2 border-t border-white/60 pt-3.5 text-[11px] tablet-pt:justify-between"
      >
        <p>&copy; {{ new Date().getFullYear() }} Le Petit Wren</p>

        <NuxtLink to="/privacy-policy" class="hover:underline">
          {{ $t('navigation.privacy-policy') }}
        </NuxtLink>
      </div>
    </div>
  </footer>
</template>
