<script setup lang="ts">
import {
  Car,
  Plane,
  Waves,
  House,
  Leaf,
  Flame,
  Moon,
  PawPrint,
  CigaretteOff,
  PartyPopper,
  Users,
  DoorOpen,
  Recycle,
  CircleParking,
} from '@lucide/vue';

defineOptions({
  name: 'PracticalInformationPage',
});

const p = 'page.practical-information.info-card';

const anchors = [
  { id: 'arrival', label: `${p}.arrival-departure.header` },
  { id: 'travel', label: 'page.practical-information.anchors.travel' },
  { id: 'pool', label: `${p}.swimming-pool.header` },
  { id: 'environment', label: `${p}.environment-energy.header` },
  { id: 'barbecue', label: `${p}.barbecue.header` },
  { id: 'rules', label: 'page.practical-information.anchors.rules' },
  { id: 'parking', label: `${p}.parking.header` },
];

const times = [
  { time: '16:00', key: 'arrival' },
  { time: '10:00', key: 'departure' },
];

const routes = ['paris', 'orleans', 'utrecht'];

const airports = [
  { key: 'bergerac', airlines: 'Transavia, Ryanair, BA, Jet2' },
  { key: 'toulouse', airlines: 'KLM, Air France, EasyJet' },
  { key: 'bordeaux', airlines: 'KLM, Air France, Lufthansa' },
];

const list = (card: string, items: string[]) =>
  items.map((item) => `${p}.${card}.list.${item}`);

const poolCards = [
  {
    id: 'swimming-pool',
    icon: Waves,
    items: list('swimming-pool', ['guarded', 'kids', 'glasses', 'salt-electrolysis-system']),
  },
  {
    id: 'poolhouse',
    icon: House,
    items: list('poolhouse', ['douche-toilet', 'cutterly', 'sport-games']),
  },
  {
    id: 'environment-energy',
    icon: Leaf,
    anchor: 'environment',
    items: list('environment-energy', ['solar-panels', 'ev', 'drinking-water', 'waste-separation']),
  },
  {
    id: 'barbecue',
    icon: Flame,
    anchor: 'barbecue',
    intro: true,
    items: list('barbecue', ['bbq', 'moved', 'check']),
  },
];

const rules = [
  { key: 'respect', icon: Moon },
  { key: 'pets', icon: PawPrint },
  { key: 'smoke-free', icon: CigaretteOff },
  { key: 'party', icon: PartyPopper },
  { key: 'groups', icon: Users },
  { key: 'visitors', icon: DoorOpen },
  { key: 'trash', icon: Recycle },
  { key: 'fire', icon: Flame },
  { key: 'max', icon: Users },
];

const parkingList = list('parking', ['places', 'charging', 'loading-cable']);
</script>

<template>
  <div>
    <PageHeader
      :title="$t('page.practical-information.hero.header')"
      :images="[
        { src: '/images/huis/3-voorzijde-vanaf-pad-halverwege.webp' },
        { src: '/images/huis/10-terras-met-meubilair.webp' },
      ]"
    >
      <h2
        id="arrival"
        class="mb-2.5 scroll-mt-24 font-serif text-[19px] font-semibold leading-[1.15] text-ink"
      >
        {{ $t(`${p}.arrival-departure.header`) }}
      </h2>

      <div class="mt-3 grid auto-rows-fr gap-3">
        <div
          v-for="item in times"
          :key="item.key"
          class="flex flex-col items-center gap-1.5 rounded-card bg-white px-[18px] py-3.5 text-center text-[13px] tablet-pt:flex-row tablet-pt:gap-4 tablet-pt:text-left"
        >
          <b
            class="flex-none font-serif text-[32px] font-semibold text-ink tablet-pt:border-r-2 tablet-pt:border-dashed tablet-pt:border-shutter tablet-pt:pr-4"
          >
            {{ item.time }}
          </b>

          <div class="min-w-0">
            <strong>{{ $t(`${p}.arrival-departure.${item.key}.header`) }}</strong>
            <p class="!mb-0 !mt-1">
              {{ $t(`${p}.arrival-departure.${item.key}.content`) }}
            </p>
          </div>
        </div>
      </div>
    </PageHeader>

    <nav
      class="border-b border-hairline"
      :aria-label="$t('page.practical-information.hero.header')"
    >
      <div class="mx-auto flex max-w-[1120px] flex-wrap gap-2 px-4 pb-[14px] text-xs font-semibold text-ink">
        <a
          v-for="anchor in anchors"
          :key="anchor.id"
          :href="`#${anchor.id}`"
          class="rounded-full border border-shutter px-3 py-[5px] hover:bg-shutter/20 focus-visible:bg-shutter/20"
        >
          {{ $t(anchor.label) }}
        </a>
      </div>
    </nav>

    <PageContainer>
      <ContentBlock id="travel" class="scroll-mt-24">
        <SectionTitle>{{ $t(`${p}.travel.header`) }}</SectionTitle>
        <p class="my-2">{{ $t(`${p}.travel.content`) }}</p>

        <ListCard class="mb-4" :title="$t(`${p}.car.header`)" :icon="Car">
          <p class="my-2">{{ $t(`${p}.car.intro`) }}</p>

          <div
            v-for="route in routes"
            :key="route"
            class="grid grid-cols-2 items-center gap-2 border-b border-hairline py-[9px] text-[13px] tablet-pt:grid-cols-[minmax(0,1.4fr)_minmax(0,.8fr)_minmax(0,.8fr)_minmax(0,1fr)]"
          >
            <span>{{ $t(`${p}.car.routes.${route}.header`) }}</span>
            <b>{{ $t(`${p}.car.routes.${route}.distance`) }}</b>
            <b>{{ $t(`${p}.car.routes.${route}.time`) }}</b>
            <small class="text-muted">{{ $t(`${p}.car.times.normal`) }}</small>
          </div>

          <p class="my-2 font-bold">{{ $t(`${p}.car.extra.header`) }}</p>
          <p class="my-2 rounded-card border border-butter-line bg-butter p-3.5">
            {{ $t(`${p}.car.extra.content`) }}
          </p>
        </ListCard>

        <ListCard class="mb-4" :title="$t(`${p}.flying.header`)" :icon="Plane">
          <div class="grid grid-cols-1 gap-3 tablet-pt:grid-cols-3">
            <p
              v-for="airport in airports"
              :key="airport.key"
              class="m-0 rounded-card bg-butter p-3 text-xs"
            >
              <b class="block font-serif text-[17px] font-semibold text-ink">
                {{ $t(`${p}.flying.airports.${airport.key}`) }}
              </b>
              {{ airport.airlines }}
            </p>
          </div>
        </ListCard>
      </ContentBlock>

      <ContentBlock id="pool" class="scroll-mt-24">
        <SectionTitle>{{ $t(`${p}.pool.header`) }}</SectionTitle>
        <p class="my-2">{{ $t(`${p}.pool.content`) }}</p>

        <div class="mt-3.5 grid grid-cols-1 gap-4 tablet-pt:grid-cols-2">
          <ListCard
            v-for="card in poolCards"
            :id="card.anchor"
            :key="card.id"
            class="scroll-mt-24"
            :title="$t(`${p}.${card.id}.header`)"
            :icon="card.icon"
          >
            <p v-if="card.intro" class="my-2">{{ $t(`${p}.${card.id}.content`) }}</p>
            <TickList :items="card.items" />
          </ListCard>
        </div>
      </ContentBlock>

      <ContentBlock id="rules" class="scroll-mt-24">
        <SectionTitle>{{ $t(`${p}.house-rules.header`) }}</SectionTitle>
        <p class="my-2">{{ $t(`${p}.house-rules.content`) }}</p>

        <div class="mt-3.5 grid auto-rows-fr grid-cols-1 gap-3 tablet-pt:grid-cols-3">
          <div
            v-for="rule in rules"
            :key="rule.key"
            class="flex min-w-0 items-start gap-3 rounded-card border border-stone bg-white p-3 text-[13px]"
          >
            <span
              class="inline-grid h-[38px] w-[38px] flex-none place-items-center rounded-full bg-ice text-ink"
            >
              <component :is="rule.icon" class="h-5 w-5" aria-hidden="true" />
            </span>
            <p class="m-0">{{ $t(`${p}.house-rules.list.${rule.key}`) }}</p>
          </div>
        </div>

        <ListCard
          id="parking"
          blue
          class="mt-4 scroll-mt-24"
          :title="$t(`${p}.parking.header`)"
          :icon="CircleParking"
        >
          <TickList light :items="parkingList" />
        </ListCard>
      </ContentBlock>
    </PageContainer>
  </div>
</template>
