<script setup lang="ts">
import { ExternalLink } from '@lucide/vue';
import type { DayAvailability } from '~/types/availability';

defineOptions({
  name: 'BookNowPage',
});

type SupportedLocale = 'nl' | 'fr' | 'en-gb';

interface MonthConfig {
  month: string;
}

interface CalendarConfig {
  availability: Record<string, DayAvailability>;
  months?: MonthConfig[];
}

interface PricingPeriod {
  dates: string;
  week: string | null;
  midweek: string | null;
  night: string | null;
  weekend: string | null;
  minStay: string | null;
  end?: boolean;
}

const { locale, t } = useI18n();

const extraCosts = computed(() => [
  {
    amount: '€ 500,00',
    label: t('page.book-now.periods.extra-cost.cost.deposit'),
  },
  {
    amount: '€ 100,00',
    label: t('page.book-now.periods.extra-cost.cost.end-cleaning'),
  },
  {
    amount: '€ 100,00',
    label: t('page.book-now.periods.extra-cost.cost.linnen'),
  },
  {
    amount: '€ 2,60',
    label: `${t('page.book-now.periods.extra-cost.cost.tourist-tax')} ${t('page.book-now.periods.extra-cost.cost.per-night')}`,
  },
]);

const config = ref<CalendarConfig | null>(null);

const availability = computed<Record<string, DayAvailability>>(
  () => config.value?.availability ?? {},
);

const pricingPeriodsNl: PricingPeriod[] = [
  {
    dates: '04 apr 2027 - 27 jun 2027',
    week: '€2.100,00',
    midweek: '€1.200,00',
    night: '€300,00',
    weekend: '€900,00',
    minStay: '3',
  },
  {
    dates: '27 jun 2027 - 04 jul 2027',
    week: '€2.275,00',
    midweek: '€1.300,00',
    night: '€325,00',
    weekend: '€975,00',
    minStay: '3',
  },
  {
    dates: '04 jul 2027 - 22 aug 2027',
    week: '€2.500,00',
    midweek: null,
    night: '€357,00',
    weekend: null,
    minStay: '7',
  },
  {
    dates: '22 aug 2027 - 29 aug 2027',
    week: '€2.275,00',
    midweek: '€1.300,00',
    night: '€325,00',
    weekend: '€975,00',
    minStay: '3',
  },
  {
    dates: '29 aug 2027',
    week: '€1.900,00',
    midweek: '€1.100,00',
    night: '€275,00',
    weekend: '€825,00',
    minStay: '3',
    end: true,
  },
];

const pricingPeriodsGb: PricingPeriod[] = [
  {
    dates: '04 Apr 2027 - 27 Jun 2027',
    week: '€2.100,00',
    midweek: '€1.200,00',
    night: '€300,00',
    weekend: '€900,00',
    minStay: '3',
  },
  {
    dates: '27 Jun 2027 - 04 Jul 2027',
    week: '€2.275,00',
    midweek: '€1.300,00',
    night: '€325,00',
    weekend: '€975,00',
    minStay: '3',
  },
  {
    dates: '04 Jul 2027 - 22 Aug 2027',
    week: '€2.500,00',
    midweek: null,
    night: '€357,00',
    weekend: null,
    minStay: '7',
  },
  {
    dates: '22 Aug 2027 - 29 Aug 2027',
    week: '€2.275,00',
    midweek: '€1.300,00',
    night: '€325,00',
    weekend: '€975,00',
    minStay: '3',
  },
  {
    dates: '29 Aug 2027',
    week: '€1.900,00',
    midweek: '€1.100,00',
    night: '€275,00',
    weekend: '€825,00',
    minStay: '3',
    end: true,
  },
];

const pricingPeriodsFr: PricingPeriod[] = [
  {
    dates: '04 avr 2027 - 27 juin 2027',
    week: '€2.100,00',
    midweek: '€1.200,00',
    night: '€300,00',
    weekend: '€900,00',
    minStay: '3',
  },
  {
    dates: '27 juin 2027 - 04 juill 2027',
    week: '€2.275,00',
    midweek: '€1.300,00',
    night: '€325,00',
    weekend: '€975,00',
    minStay: '3',
  },
  {
    dates: '04 juill 2027 - 22 août 2027',
    week: '€2.500,00',
    midweek: null,
    night: '€357,00',
    weekend: null,
    minStay: '7',
  },
  {
    dates: '22 août 2027 - 29 août 2027',
    week: '€2.275,00',
    midweek: '€1.300,00',
    night: '€325,00',
    weekend: '€975,00',
    minStay: '3',
  },
  {
    dates: '29 août 2027',
    week: '€1.900,00',
    midweek: '€1.100,00',
    night: '€275,00',
    weekend: '€825,00',
    minStay: '3',
    end: true,
  },
];

const arraysByLocale: Record<SupportedLocale, PricingPeriod[]> = {
  nl: pricingPeriodsNl,
  fr: pricingPeriodsFr,
  'en-gb': pricingPeriodsGb,
};

const pricingPeriods = computed<PricingPeriod[]>(() => {
  const currentLocale = locale.value as SupportedLocale;

  return arraysByLocale[currentLocale] ?? pricingPeriodsNl;
});

onMounted(async () => {
  try {
    config.value = await $fetch<CalendarConfig>('/calendar.json');
  } catch (error) {
    console.error(error);
  }
});
</script>

<template>
  <div>
    <PageHeader :title="$t('navigation.book-now')" />

    <PageContainer>
      <ContentBlock card first>
        <div
          class="flex flex-col gap-7 tablet-pt:flex-row tablet-pt:items-center"
        >
          <img
            src="/images/SudArrangeLogo.webp"
            alt="Sud'Arrange"
            class="w-[170px] flex-none self-start rounded-card bg-white p-2.5"
          />

          <div class="min-w-0">
            <SectionTitle>{{
              $t('page.book-now.info-card.booking.header')
            }}</SectionTitle>

            <p class="my-2">
              {{ $t('page.book-now.info-card.booking.content') }}
            </p>

            <AppButton
              href="https://sudarrange.com/property/fumel-47500-gite-le-petit-wren-maison-de-vacances-holiday-house/#request_form"
              variant="solid"
              class="mt-2 !whitespace-normal text-center"
            >
              {{ $t('common.open-contact-form') }}
              <ExternalLink class="ml-1.5 h-[14px] w-[14px] flex-none" aria-hidden="true" />
            </AppButton>
          </div>
        </div>
      </ContentBlock>

      <ContentBlock card>
        <SectionTitle>{{
          $t('page.book-now.header.tarif-available')
        }}</SectionTitle>
        <p class="my-2 text-muted">
          {{ $t('page.book-now.sub-header.tarif-available') }}
        </p>

        <div class="mt-5 grid gap-2.5 text-sm">
          <div
            class="hidden grid-cols-[minmax(0,1.7fr)_minmax(0,1.1fr)_repeat(4,minmax(0,.9fr))] items-center gap-2.5 px-5 text-center text-[11px] font-bold uppercase tracking-[.08em] text-muted tablet-pt:grid"
          >
            <span class="text-left">{{
              $t('page.book-now.periods.columns.period')
            }}</span>
            <span>{{ $t('page.book-now.periods.columns.per-week') }}</span>
            <span>{{ $t('page.book-now.periods.columns.mid-week') }}</span>
            <span>{{ $t('page.book-now.periods.columns.weekend') }}</span>
            <span>{{ $t('page.book-now.periods.columns.night') }}</span>
            <span>{{ $t('page.book-now.periods.columns.min-stay') }}</span>
          </div>

          <div
            v-for="(period, index) in pricingPeriods"
            :key="index"
            class="grid grid-cols-2 items-center gap-2.5 rounded-[18px] border border-stone bg-white px-5 py-3.5 text-center tablet-pt:grid-cols-[minmax(0,1.7fr)_minmax(0,1.1fr)_repeat(4,minmax(0,.9fr))] tablet-pt:rounded-full"
          >
            <span
              class="col-span-2 flex items-center justify-center font-serif text-base leading-[1.3] text-ink tablet-pt:col-span-1 tablet-pt:justify-start"
            >
              <span>
                {{ period.dates }}
                <template v-if="period.end">{{
                  $t('page.book-now.periods.end-season')
                }}</template>
              </span>
            </span>

            <span
              v-for="cell in [
                {
                  key: 'week',
                  value: period.week,
                  class: 'font-serif text-[23px] font-semibold text-ink',
                },
                { key: 'mid-week', value: period.midweek },
                { key: 'weekend', value: period.weekend },
                { key: 'night', value: period.night },
              ]"
              :key="cell.key"
              :class="cell.class"
            >
              <span
                class="block font-sans text-[10px] font-bold uppercase text-muted tablet-pt:hidden"
              >
                {{
                  $t(
                    `page.book-now.periods.columns.${cell.key === 'week' ? 'per-week' : cell.key}`,
                  )
                }}
              </span>
              {{ cell.value ?? $t('page.book-now.periods.n-a') }}
            </span>

            <span
              class="col-span-2 rounded-full bg-ice px-1 py-[5px] text-[11px] font-semibold text-ink tablet-pt:col-span-1"
            >
              {{
                period.minStay === null
                  ? $t('page.book-now.periods.n-a')
                  : `${period.minStay} ${$t('page.book-now.periods.nights')}`
              }}
            </span>
          </div>
        </div>

        <div class="mt-[26px] rounded-card bg-butter p-3.5 tablet-pt:p-5">
          <h3
            class="mb-3 font-serif text-xl font-semibold leading-[1.15] text-ink"
          >
            {{ $t('page.book-now.periods.extra-cost.header') }}
          </h3>

          <div
            class="grid grid-cols-2 gap-2 tablet-pt:grid-cols-4 tablet-pt:gap-3"
          >
            <p
              v-for="cost in extraCosts"
              :key="cost.label"
              class="my-2 rounded-card bg-white px-0.5 py-2.5 text-center text-[11px] text-muted tablet-pt:p-3 tablet-pt:text-xs"
            >
              <b
                class="block font-serif text-[21px] font-semibold leading-[normal] text-ink"
                >{{ cost.amount }}</b
              >
              {{ cost.label }}
            </p>
          </div>
        </div>
      </ContentBlock>

      <ContentBlock card>
        <SectionTitle class="mb-3">
          {{ $t('page.book-now.header.available') }}
        </SectionTitle>

        <AvailabilityCalendar
          :months="config?.months ?? []"
          :availability="availability"
        />
      </ContentBlock>
    </PageContainer>
  </div>
</template>
