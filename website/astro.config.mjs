// The Localization docs site on the MrBogomips site harness. The URL, base path, languages, repository and hue come from
// the site's entry ("localization") in the governed-site registry of @mrbogomips/seo; the site adds its value proposition
// (the landing pages' title), title, header links and sidebar.
import { defineSiteConfig } from '@mrbogomips/theme';

export default defineSiteConfig('localization', {
  zoomImages: true,
  valueProposition: {
    en: 'Typed messages, read in any language',
    it: 'Messaggi tipizzati, letti in ogni lingua',
  },
  navigation: {
    en: [{ label: 'API reference', path: 'api/' }, { label: 'Changelog', path: 'changelog/' }],
    it: [{ label: 'Riferimento API', path: 'api/' }, { label: 'Changelog', path: 'changelog/' }],
  },
  starlight: {
    title: 'Localization',
    sidebar: [
      { label: 'Introduction', translations: { it: 'Introduzione' }, slug: '' },
      {
        label: 'Getting Started',
        translations: { it: 'Per iniziare' },
        items: [{ autogenerate: { directory: 'getting-started' } }],
      },
      {
        label: 'Concepts',
        translations: { it: 'Concetti (in inglese)' },
        items: [{ autogenerate: { directory: 'concepts' } }],
      },
      {
        label: 'Guides',
        translations: { it: 'Guide (in inglese)' },
        items: [{ autogenerate: { directory: 'guides' } }],
      },
      {
        label: 'API Reference',
        translations: { it: 'Riferimento API (in inglese)' },
        items: [{ autogenerate: { directory: 'api' } }],
      },
      { label: 'Changelog', translations: { it: 'Changelog (in inglese)' }, slug: 'changelog' },
    ],
  },
});
