<script setup lang="ts">
import { House, Phone, Mail, FileText, MapPin, ExternalLink } from '@lucide/vue';

defineOptions({
  name: 'ContactPage',
});

const { t } = useI18n();

const email = 'info@sudarrange.com';

// Message lines: agency, phone, e-mail, contact form label.
const lines = computed(() =>
  t('page.contact.info-card.booking.content', {
    newline: '\n',
    mailto: email,
    form: '',
  })
    .split('\n')
    .map((line) => line.trim()),
);

// Only the number itself is the tel: link, the label in front of it stays plain text.
const phone = computed(() => {
  const [label = '', number = ''] = lines.value[1]?.split(/(?=\+)/) ?? [];
  return { label, number };
});

const rows = computed(() => [
  { icon: House, text: lines.value[0] },
  { icon: Phone, text: lines.value[1], phone: true },
  { icon: Mail, text: lines.value[2], href: `mailto:${email}` },
]);

const formUrl =
  'https://sudarrange.com/property/fumel-47500-gite-le-petit-wren-maison-de-vacances-holiday-house/#request_form';
</script>

<template>
  <div>
    <PageHeader :title="$t('navigation.contact')" />

    <PageContainer>
      <ContentBlock card first>
        <div class="grid grid-cols-1 gap-5 tablet-pt:grid-cols-2">
          <div
            class="flex min-w-0 flex-col rounded-card border border-stone bg-butter p-[22px]"
          >
            <h2 class="font-serif text-[26px] font-semibold leading-[1.15] text-ink">
              {{ $t('page.contact.info-card.booking.header') }}
            </h2>

            <div class="mb-[18px] mt-3.5">
              <p
                v-for="row in rows"
                :key="row.text"
                class="m-0 flex items-center gap-3 border-b border-butter-line py-3"
              >
                <span
                  class="inline-grid h-[38px] w-[38px] flex-none place-items-center rounded-full bg-ice text-ink"
                >
                  <component :is="row.icon" class="h-5 w-5" aria-hidden="true" />
                </span>
                <span v-if="row.phone" class="min-w-0">
                  {{ phone.label }}
                  <a href="tel:+33658316663" class="font-semibold text-ink underline">{{ phone.number }}</a>
                </span>
                <a v-else-if="row.href" :href="row.href" class="min-w-0 font-semibold text-ink underline">
                  {{ row.text }}
                </a>
                <span v-else class="min-w-0">{{ row.text }}</span>
              </p>
            </div>

            <div
              class="mt-auto flex flex-col items-center gap-3 rounded-card bg-white p-3.5 text-center font-semibold text-ink tablet-pt:flex-row tablet-pt:flex-wrap tablet-pt:py-3 tablet-pt:pl-[18px] tablet-pt:pr-3 tablet-pt:text-left"
            >
              <FileText class="h-5 w-5 flex-none" aria-hidden="true" />
              <span class="min-w-0 flex-1 self-stretch tablet-pt:self-auto">{{ lines[3] }}</span>
              <AppButton :href="formUrl" variant="solid" class="!whitespace-normal text-center">
                {{ $t('common.open-contact-form') }}
                <ExternalLink class="ml-1.5 h-[14px] w-[14px] flex-none" aria-hidden="true" />
              </AppButton>
            </div>
          </div>

          <div class="flex min-w-0 flex-col rounded-card border border-stone bg-white p-2.5">
            <div class="relative h-[220px] tablet-pt:aspect-[10/7] tablet-pt:h-auto tablet-pt:flex-1">
              <img
                src="/images/huis/2-voorzijde-vanaf-pad.webp"
                alt=""
                class="absolute inset-0 h-full w-full rounded-lg object-cover"
              >
            </div>

            <p class="mx-2 mb-0.5 mt-2.5 flex items-center gap-3">
              <span
                class="inline-grid h-[38px] w-[38px] flex-none place-items-center rounded-full bg-ice text-ink"
              >
                <MapPin class="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <b>47500 Fumel</b><br>
                Department Lot-et-Garonne<br>
                Regio Nouvelle Aquitaine<br>
                Zuidwest-Frankrijk
              </span>
            </p>
          </div>
        </div>
      </ContentBlock>
    </PageContainer>
  </div>
</template>
