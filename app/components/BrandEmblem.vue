<script setup lang="ts">
defineOptions({
  name: 'BrandEmblem',
});
</script>

<template>
  <span
    class="relative block h-[90px] w-[90px] rounded-full border-[3px] border-shutter bg-white shadow-emblem tablet-ls:h-[110px] tablet-ls:w-[110px]"
  >
    <img
      src="/images/brand/mark.png"
      alt=""
      class="absolute left-1/2 top-[43%] h-[46%] w-auto -translate-x-1/2 -translate-y-1/2"
    >

    <svg
      viewBox="0 0 100 100"
      class="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <path id="emblem-arc" d="M 9.5 50 A 40.5 40.5 0 0 0 90.5 50" />
      </defs>
      <text
        class="fill-emblem font-display text-[14.5px] tablet-ls:text-[13.5px]"
        text-anchor="middle"
        letter-spacing="1.6"
      >
        <textPath href="#emblem-arc" startOffset="50%">LE PETIT WREN</textPath>
      </text>
    </svg>
  </span>
</template>
