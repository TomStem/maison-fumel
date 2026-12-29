<script setup lang="ts">
defineOptions({
  name: 'AppButton',
});

interface Props {
  to?: string;
  href?: string;
  variant?: 'butter' | 'white' | 'ghost' | 'solid';
  small?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  to: undefined,
  href: undefined,
  variant: 'butter',
  small: false,
});

const tag = computed(() => {
  if (props.to) return resolveComponent('NuxtLink');
  return props.href ? 'a' : 'button';
});

const variants = {
  butter: 'border-butter-line bg-butter text-ink',
  white: 'border-butter-line bg-white text-ink',
  ghost: 'border-white bg-transparent text-white',
  solid: 'border-ink bg-ink text-white',
};
</script>

<template>
  <component
    :is="tag"
    :to="to"
    :href="href"
    :type="tag === 'button' ? 'button' : undefined"
    :target="href ? '_blank' : undefined"
    :rel="href ? 'noopener' : undefined"
    class="inline-flex items-center justify-center whitespace-nowrap rounded-full border font-bold leading-normal transition-[filter] hover:brightness-95"
    :class="[
      variants[variant],
      small ? 'px-[15px] py-[7px] text-xs' : 'px-[18px] py-2 text-[13px]',
    ]"
  >
    <slot />
  </component>
</template>
