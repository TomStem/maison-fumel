<script setup lang="ts">
import { Menu, X } from '@lucide/vue';

defineOptions({
  name: 'SiteHeader',
});

const route = useRoute();
const isMenuOpen = ref(false);

const menuItems = [
  { name: 'navigation.home', path: '/' },
  { name: 'navigation.the-house', path: '/the-house' },
  { name: 'navigation.photos', path: '/photos' },
  { name: 'navigation.area', path: '/area' },
  { name: 'navigation.practical-information', path: '/practical-information' },
  { name: 'navigation.book-now', path: '/book-now' },
  { name: 'navigation.contact', path: '/contact' },
];

watch(() => route.path, () => {
  isMenuOpen.value = false;
});

const linkClass =
  "relative block px-[11px] py-2 text-[13.5px] font-medium leading-normal after:absolute after:inset-x-[11px] after:bottom-px after:h-[5px] after:origin-left after:scale-x-0 after:rounded-full after:bg-butter after:transition-transform after:duration-[250ms] hover:after:scale-x-100 focus-visible:after:scale-x-100 aria-[current=page]:font-bold aria-[current=page]:after:scale-x-100 focus-visible:outline-none";
</script>

<template>
  <header class="sticky top-0 z-50 bg-shutter text-nav-text">
    <div
      class="relative mx-auto flex min-h-[58px] max-w-[1120px] items-center px-4 py-2 tablet-ls:min-h-[63px] tablet-ls:px-[22px]"
    >
      <NuxtLink
        to="/"
        aria-label="Le Petit Wren"
        class="relative z-10 -mb-[50px] mt-0.5 flex-none self-start tablet-ls:-mb-[68px] tablet-ls:mt-1"
      >
        <BrandEmblem />
      </NuxtLink>

      <nav
        class="ml-auto hidden items-center tablet-ls:flex"
        :aria-label="$t('navigation.menu')"
      >
        <ul class="m-0 flex list-none items-center gap-1 p-0">
          <li v-for="item in menuItems" :key="item.path">
            <NuxtLink :to="item.path" :class="linkClass">
              {{ $t(item.name) }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="ml-auto flex items-center gap-4 tablet-ls:ml-[22px]">
        <LanguageSwitcher />

        <button
          type="button"
          class="tablet-ls:hidden"
          :aria-label="$t('navigation.menu')"
          :aria-expanded="isMenuOpen"
          aria-controls="mobile-menu"
          @click="isMenuOpen = !isMenuOpen"
        >
          <X v-if="isMenuOpen" class="h-6 w-6" aria-hidden="true" />
          <Menu v-else class="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        leave-active-class="transition duration-150 ease-in"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <nav
          v-if="isMenuOpen"
          id="mobile-menu"
          class="absolute inset-x-0 top-full bg-shutter px-4 pb-6 pt-12 shadow-card tablet-ls:hidden"
          :aria-label="$t('navigation.menu')"
        >
          <ul class="m-0 flex list-none flex-col items-center gap-1 p-0">
            <li v-for="item in menuItems" :key="item.path" class="w-full">
              <NuxtLink
                :to="item.path"
                class="block rounded-xl px-4 py-3 text-center font-medium hover:bg-white/20 aria-[current=page]:bg-white/20 aria-[current=page]:font-bold"
              >
                {{ $t(item.name) }}
              </NuxtLink>
            </li>
          </ul>
        </nav>
      </Transition>
    </div>
  </header>
</template>
