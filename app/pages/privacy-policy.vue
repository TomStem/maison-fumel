<script setup lang="ts">
defineOptions({
  name: 'PrivacyPolicyPage',
});

const sections = [
  { header: 'visitWebsiteHeader', content: 'visitWebsiteContent' },
  { header: 'emailContactHeader', content: 'emailContactContent', mail: true },
  { header: 'externalHeader', content: 'externalContent' },
  { header: 'cookiesHeader', content: 'cookiesContent' },
  { header: 'rightsHeader', content: 'rightsContent', mail: true },
];
</script>

<template>
  <div>
    <PageHeader :title="$t('navigation.privacy-policy')" />

    <PageContainer>
      <ContentBlock card first>
        <p class="my-2">{{ $t('page.privacy-policy.intro') }}</p>

        <template v-for="section in sections" :key="section.header">
          <h2 class="mb-2 mt-6 font-serif text-xl font-semibold leading-[1.15] text-ink">
            {{ $t(`page.privacy-policy.${section.header}`) }}
          </h2>

          <i18n-t
            v-if="section.mail"
            :keypath="`page.privacy-policy.${section.content}`"
            tag="p"
            class="my-2"
          >
            <template #mailto>
              <a href="mailto:info@lepetitwren.com" class="font-semibold text-ink underline">info@lepetitwren.com</a>
            </template>
          </i18n-t>

          <p v-else class="my-2">{{ $t(`page.privacy-policy.${section.content}`) }}</p>
        </template>
      </ContentBlock>
    </PageContainer>
  </div>
</template>
