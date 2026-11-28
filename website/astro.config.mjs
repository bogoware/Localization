// The Localization docs site on the MrBogomips site harness. The URL, base path, languages, mark and
// inks come from the site's entry ("localization") in the governed-site registry of @mrbogomips/seo;
// the site adds its value proposition (the landing pages' title), title, sidebar, styles and links.
import { defineSiteConfig } from '@mrbogomips/theme';

export default defineSiteConfig('localization', {
  valueProposition: {
    en: 'FQDN-keyed localization for .NET',
    it: 'Localizzazione per .NET con chiavi FQDN',
  },
  starlight: {
    title: 'Localization',
    customCss: ['./src/styles/tables.css'],
    social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/bogoware/Localization' }],
    editLink: {
      baseUrl: 'https://github.com/bogoware/Localization/edit/rel/prod/website/',
    },
    sidebar: [
      { label: 'Introduction', translations: { it: 'Introduzione' }, slug: '' },
      { label: 'Changelog', translations: { it: 'Changelog (in inglese)' }, slug: 'changelog' },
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
    ],
  },
});
