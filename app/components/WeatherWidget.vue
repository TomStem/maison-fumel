<script setup>
import { Cloud, CloudFog, CloudLightning, CloudRain, CloudSun, Snowflake, Sun } from '@lucide/vue';

const { data: weather, pending, error } = await useFetch(
'https://api.weatherapi.com/v1/forecast.json?key=59624a9c62a246e09c6180643221402&q=Fumel&days=1');

const icons = [
  [[1000], Sun],
  [[1003], CloudSun],
  [[1030, 1135, 1147], CloudFog],
  [[1066, 1114, 1117, 1210, 1213, 1216, 1219, 1222, 1225, 1255, 1258], Snowflake],
  [[1087, 1273, 1276, 1279, 1282], CloudLightning],
];

const icon = computed(() => {
  const code = weather.value?.current.condition.code;
  const match = icons.find(([codes]) => codes.includes(code));

  if (match) return match[1];

  return code >= 1063 ? CloudRain : Cloud;
});
</script>

<template>
  <div class="flex items-center gap-2.5 rounded-card bg-white p-3 text-xs text-ink">
    <div v-if="pending">Loading weather...</div>
    <div v-else-if="error">Could not load weather.</div>
    <template v-else>
      <component :is="icon" class="h-[34px] w-[34px] flex-none" aria-hidden="true" />
      <div>
        <div class="font-serif text-2xl font-semibold leading-tight">
          {{ Math.round(weather.current.temp_c) }}°C
        </div>
        <p>{{ weather.current.condition.text }}</p>
        <p>
          L: {{ Math.round(weather.forecast.forecastday[0].day.mintemp_c) }}°
          H: {{ Math.round(weather.forecast.forecastday[0].day.maxtemp_c) }}°
        </p>
      </div>
    </template>
  </div>
</template>
