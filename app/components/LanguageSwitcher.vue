<script setup lang="ts">
import 'flag-icons/css/flag-icons.min.css';
import { onClickOutside } from '@vueuse/core';

defineOptions({
  name: 'LanguageSwitcher',
});

const { locales, locale, setLocale, t } = useI18n();

const localeToFlag: Record<string, string> = {
  'en-gb': 'gb',
  nl: 'nl',
  fr: 'fr',
};

const isOpen = ref(false);
const root = ref<HTMLElement | null>(null);
const trigger = ref<HTMLButtonElement | null>(null);
const menu = ref<HTMLElement | null>(null);

const languages = computed(() =>
  locales.value.map((item) => ({ code: item.code, name: item.name ?? item.code })),
);
const currentName = computed(
  () => languages.value.find((item) => item.code === locale.value)?.name ?? '',
);

const items = () =>
  Array.from(menu.value?.querySelectorAll<HTMLElement>('[role="menuitemradio"]') ?? []);

function close(returnFocus = false) {
  isOpen.value = false;
  if (returnFocus) trigger.value?.focus();
}

async function open() {
  isOpen.value = true;
  await nextTick();
  const list = items();
  (list.find((item) => item.getAttribute('aria-checked') === 'true') ?? list[0])?.focus();
}

function toggle() {
  if (isOpen.value) close();
  else open();
}

function moveFocus(step: number) {
  const list = items();
  const index = list.indexOf(document.activeElement as HTMLElement);
  list[(index + step + list.length) % list.length]?.focus();
}

function onMenuKeydown(event: KeyboardEvent) {
  const actions: Record<string, () => void> = {
    ArrowDown: () => moveFocus(1),
    ArrowUp: () => moveFocus(-1),
    Home: () => items()[0]?.focus(),
    End: () => items().at(-1)?.focus(),
    Escape: () => close(true),
    Tab: () => close(),
  };
  const action = actions[event.key];

  if (!action) return;
  if (event.key !== 'Tab') event.preventDefault();
  action();
}

async function select(code: string) {
  close(true);
  await setLocale(code as 'nl' | 'fr' | 'en-gb');
}

onClickOutside(root, () => close());
</script>

<template>
  <!-- Pages are prerendered in Dutch and hydration keeps those classes, so render on the client -->
  <ClientOnly>
    <div ref="root" class="relative">
      <button
        ref="trigger"
        type="button"
        class="flex items-center gap-1 rounded p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        aria-haspopup="menu"
        :aria-expanded="isOpen"
        :aria-label="`${t('navigation.language')}: ${currentName}`"
        @click="toggle"
        @keydown.down.prevent="open"
      >
        <span
          class="fi !h-4 !w-[22px] rounded-sm shadow-[0_0_0_1px_rgba(255,255,255,.7)]"
          :class="`fi-${localeToFlag[locale]}`"
        />
        <span class="text-[10px]" aria-hidden="true">▾</span>
      </button>

      <ul
        v-show="isOpen"
        ref="menu"
        role="menu"
        class="absolute right-0 top-full z-10 mt-2 min-w-[10rem] list-none rounded-card bg-white p-1 shadow-card"
        @keydown="onMenuKeydown"
      >
        <li v-for="language in languages" :key="language.code" role="none">
          <button
            type="button"
            role="menuitemradio"
            tabindex="-1"
            :aria-checked="language.code === locale"
            class="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] font-medium text-ink hover:bg-butter focus-visible:bg-butter focus-visible:outline-none aria-checked:font-bold"
            @click="select(language.code)"
          >
            <span
              class="fi !h-4 !w-[22px] rounded-sm shadow-[0_0_0_1px_#e6e2d6]"
              :class="`fi-${localeToFlag[language.code]}`"
            />
            {{ language.name }}
          </button>
        </li>
      </ul>
    </div>

    <template #fallback>
      <div class="h-6 w-[42px]" />
    </template>
  </ClientOnly>
</template>
