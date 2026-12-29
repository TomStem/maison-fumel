export function useParagraphs() {
  const { t } = useI18n();

  // Locale messages separate paragraphs with a {newline} placeholder.
  return (key: string) =>
    t(key, { newline: '\n', newLine: '', links: '', footer: '' })
      .split('\n')
      .map((paragraph) => paragraph.trim())
      .filter(Boolean);
}
