<script setup lang="ts">
import type { AvailabilityStatus, DayAvailability } from '~/types/availability';

defineOptions({
  name: 'AvailabilityCalendar',
});

interface Props {
  months: { month: string }[];
  availability: Record<string, DayAvailability>;
}

const props = defineProps<Props>();

const { locale, t } = useI18n();

const statusClasses: Record<AvailabilityStatus, string> = {
  available: 'border-transparent bg-available',
  option: 'border-dashed border-option-line bg-option',
  booked: 'border-transparent bg-booked',
};

const morningClasses: Record<AvailabilityStatus, string> = {
  available: 'from-available',
  option: 'from-option',
  booked: 'from-booked',
};

const afternoonClasses: Record<AvailabilityStatus, string> = {
  available: 'to-available',
  option: 'to-option',
  booked: 'to-booked',
};

const splitSwatchClasses = [
  'border-transparent bg-gradient-to-br from-50% to-50% bg-origin-border',
  morningClasses.booked,
  afternoonClasses.available,
];

const statusLabel = (status: AvailabilityStatus) =>
  t(`page.book-now.status.${status}`);

const describeDay = (number: number, value?: DayAvailability) => {
  if (!value) {
    return { number, label: '', classes: 'border-transparent' };
  }

  const isSplit =
    typeof value === 'object' && value.morning !== value.afternoon;

  if (isSplit) {
    return {
      number,
      label: `${t('page.book-now.status.morning')}: ${statusLabel(value.morning)}, ${t('page.book-now.status.afternoon')}: ${statusLabel(value.afternoon)}`,
      classes: [
        'border-transparent bg-gradient-to-br from-50% to-50% bg-origin-border',
        morningClasses[value.morning],
        afternoonClasses[value.afternoon],
      ],
    };
  }

  const status = typeof value === 'object' ? value.morning : value;

  return {
    number,
    label: statusLabel(status),
    classes: [statusClasses[status], { 'line-through': status === 'booked' }],
  };
};

// 1 January 2024 is a Monday.
const weekdays = computed(() => {
  const format = new Intl.DateTimeFormat(locale.value, { weekday: 'short' });

  return Array.from({ length: 7 }, (_, i) =>
    format.format(new Date(2024, 0, i + 1)).slice(0, 2),
  );
});

const calendarMonths = computed(() => {
  const format = new Intl.DateTimeFormat(locale.value, {
    month: 'long',
    year: 'numeric',
  });

  return props.months.map(({ month }) => {
    const [year, monthNumber] = month.split('-').map(Number) as [
      number,
      number,
    ];
    const firstDay = new Date(year, monthNumber - 1, 1);
    const dayCount = new Date(year, monthNumber, 0).getDate();

    return {
      key: month,
      title: format.format(firstDay),
      offset: (firstDay.getDay() + 6) % 7,
      days: Array.from({ length: dayCount }, (_, i) =>
        describeDay(
          i + 1,
          props.availability[`${month}-${String(i + 1).padStart(2, '0')}`],
        ),
      ),
    };
  });
});
</script>

<template>
  <div>
    <ul
      class="mb-[18px] mt-3 flex flex-wrap gap-[18px] text-[13px] font-semibold text-ink"
    >
      <li
        v-for="(classes, status) in statusClasses"
        :key="status"
        class="flex items-center gap-1.5"
      >
        <span class="h-[18px] w-[18px] rounded-[5px] border" :class="classes" />
        {{ statusLabel(status) }}
      </li>
    </ul>

    <div class="grid grid-cols-1 gap-4 tablet-pt:grid-cols-2">
      <div
        v-for="month in calendarMonths"
        :key="month.key"
        class="min-w-0 rounded-card border border-stone bg-white p-4"
      >
        <h3
          class="mb-2.5 text-center font-serif text-[17px] font-semibold capitalize leading-[1.15] text-ink"
        >
          {{ month.title }}
        </h3>

        <div class="grid grid-cols-7 gap-1 text-center text-xs">
          <span
            v-for="weekday in weekdays"
            :key="weekday"
            class="text-[10px] font-bold capitalize text-muted"
          >
            {{ weekday }}
          </span>

          <span v-for="blank in month.offset" :key="`blank-${blank}`" />

          <span
            v-for="day in month.days"
            :key="day.number"
            class="rounded-[7px] border py-[7px]"
            :class="day.classes"
          >
            {{ day.number }}
            <span v-if="day.label" class="sr-only">{{ day.label }}</span>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
