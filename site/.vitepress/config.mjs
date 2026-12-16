import { defineConfig } from 'vitepress';
import { readFileSync } from 'node:fs';
const versions = JSON.parse(readFileSync(new URL('../versions.json', import.meta.url), 'utf8'));
const defaultVersion = versions.find(version => version.released)?.id ?? 'dev';
const sidebarFor = version => [
  ...(['26.1.5-rc3', '26.1.4-rc3', '26.1.3-rc3', 'dev'].includes(version) ? [{ text: 'Component directory', link: `/components/${version}` }] : []),
  ...versions.find(v => v.id === version).navigation.map(({ text, items }) => ({ text, collapsed: false, items: items.map(({ slug, title }) => ({ text: title, link: `/v/${version}/${slug}` })) }))
];
export default defineConfig({
  base: '/docs/',
  title: 'Clinimatix Caravel',
  description: 'Guides and reference for building applications with Clinimatix Caravel on native .NET foundations.',
  cleanUrls: false,
  appearance: false,
  lastUpdated: false,
  head: [['link', { rel: 'icon', href: '/docs/assets/clinimatix-mark.png' }]],
  themeConfig: {
    logo: { src: '/assets/clinimatix-logo.png', alt: 'Clinimatix' },
    siteTitle: 'Caravel',
    logoLink: { link: '/', target: '_self' },
    nav: [{ text: 'Documentation', link: '/' }, { text: 'Versions', link: '/versions' }, { text: 'Contribute', link: 'https://github.com/Clinimatix/Caravel-Docs' }],
    socialLinks: [{ icon: 'github', link: 'https://github.com/Clinimatix/Caravel' }],
    search: { provider: 'local' },
    outline: { label: 'On this page', level: [2, 3] },
    sidebar: { '/components/26.1.5-rc3': sidebarFor('26.1.5-rc3'), '/components/26.1.4-rc3': sidebarFor('26.1.4-rc3'), '/components/dev': sidebarFor('dev'), '/components/26.1.3-rc3': sidebarFor('26.1.3-rc3'), '/': sidebarFor(defaultVersion), ...Object.fromEntries(versions.map(version => [`/v/${version.id}/`, sidebarFor(version.id)])) },
    footer: { message: 'Open source under the MIT license.', copyright: 'Copyright © Clinimatix, LLC' }
  }
});
