const SITE_URL = 'https://lepetitwren.com';
const SITE_NAME = 'Le Petit Wren';
const SHARE_IMAGE = `${SITE_URL}/images/share.jpg`;

// Route path -> navigation / seo key.
const PAGE_KEYS: Record<string, string> = {
  '/': 'home',
  '/the-house': 'the-house',
  '/photos': 'photos',
  '/area': 'area',
  '/practical-information': 'practical-information',
  '/book-now': 'book-now',
  '/contact': 'contact',
  '/privacy-policy': 'privacy-policy',
};

export function useSeo() {
  const route = useRoute();
  const { t, locale } = useI18n();

  const key = computed(() => PAGE_KEYS[route.path.replace(/(.)\/$/, '$1')] ?? 'home');
  const title = computed(() =>
    key.value === 'home'
      ? t('seo.home.title')
      : `${t(`navigation.${key.value}`)} | ${SITE_NAME}`,
  );
  const description = computed(() => t(`seo.${key.value}.description`));
  // The live host redirects /page to /page/, so the canonical URL has a trailing slash.
  const url = computed(() => `${SITE_URL}${key.value === 'home' ? '/' : `/${key.value}/`}`);

  useHead({
    title,
    htmlAttrs: { lang: locale },
    link: [{ rel: 'canonical', href: url }],
    meta: [
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: SITE_NAME },
      { property: 'og:url', content: url },
      { property: 'og:image', content: SHARE_IMAGE },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  });
}
