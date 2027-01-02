// @ts-check
import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'

export default defineConfig({
  site: 'https://nomad.pages.dev',
  // Template files and thumbnails are served as-is from static/ (see CLAUDE.md).
  publicDir: './static',
  redirects: {
    '/docs/': '/',
    '/docs/api/developers/frontends-.ui-folder/': '/docs/api/developers/frontends/'
  },
  integrations: [
    starlight({
      title: 'Nomad.dev',
      description: 'A collection of resources for developers using Nomad Browser',
      logo: { src: './src/assets/logo.png' },
      favicon: '/logo.png',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/knownasilya/nomad' }
      ],
      editLink: { baseUrl: 'https://github.com/knownasilya/nomad.dev/edit/master/' },
      lastUpdated: true,
      customCss: ['./src/styles/custom.css'],
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://nomad.pages.dev/opengraph.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } }
      ],
      sidebar: [
        {
          label: 'Templates',
          items: [
            { label: 'Gallery', slug: 'docs/templates' },
            { autogenerate: { directory: 'docs/templates' } }
          ]
        },
        {
          label: 'API Documentation',
          items: [
            { label: 'Overview', slug: 'docs/api' },
            'docs/api/getting-started-with-nomad',
            'docs/api/faq',
            {
              label: 'Beginner Guides',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'docs/api/beginner' },
                { autogenerate: { directory: 'docs/api/beginner' } }
              ]
            },
            {
              label: 'Intermediate Guides',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'docs/api/intermediate' },
                { autogenerate: { directory: 'docs/api/intermediate' } }
              ]
            },
            {
              label: 'Advanced Guides',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'docs/api/advanced' },
                { autogenerate: { directory: 'docs/api/advanced' } }
              ]
            },
            {
              label: 'APIs',
              items: [
                { label: 'Overview', slug: 'docs/api/apis' },
                { autogenerate: { directory: 'docs/api/apis' } }
              ]
            },
            {
              label: 'Developer Reference',
              items: [
                { label: 'Overview', slug: 'docs/api/developers' },
                { autogenerate: { directory: 'docs/api/developers' } }
              ]
            },
            {
              label: 'Help',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'docs/api/help' },
                { autogenerate: { directory: 'docs/api/help' } }
              ]
            }
          ]
        },
        {
          label: 'Tutorials',
          items: [
            { label: 'Overview', slug: 'docs/tutorials' },
            { autogenerate: { directory: 'docs/tutorials' } }
          ]
        },
        {
          label: 'News',
          collapsed: true,
          items: [
            { label: 'All posts', slug: 'posts' },
            'posts/whats-new-in-1-88',
            'posts/whats-new-in-1-87',
            'posts/whats-new-in-1-86',
            'posts/whats-new-in-1-85',
            'posts/whats-new-in-1-84',
            'posts/whats-new-in-1-83',
            'posts/whats-new-in-1-82',
            'posts/whats-new-in-1-81',
            'posts/whats-new-in-1-80',
            'posts/whats-new-in-1-79',
            'posts/whats-new-in-1-77',
            'posts/whats-new-in-1-76',
            'posts/whats-new-in-1-75',
            'posts/whats-new-in-1-74',
            'posts/whats-new-in-1-73',
            'posts/whats-new-in-1-72',
            'posts/whats-new-in-1-71',
            'posts/whats-new-in-1-70',
            'posts/whats-new-in-1-69',
            'posts/whats-new-in-1-68',
            'posts/whats-new-in-1-67',
            'posts/whats-new-in-1-66',
            'posts/whats-new-in-1-65',
            'posts/whats-new-in-1-64',
            'posts/whats-new-in-1-63',
            'posts/whats-new-in-1-62',
            'posts/whats-new-in-1-61',
            'posts/whats-new-in-1-60',
            'posts/whats-new-in-1-59',
            'posts/whats-new-in-1-58',
            'posts/whats-new-in-1-57',
            'posts/whats-new-in-1-56',
            'posts/whats-new-in-1-55',
            'posts/whats-new-in-1-54',
            'posts/whats-new-in-1-53',
            'posts/whats-new-in-1-52',
            'posts/whats-new-in-1-51',
            'posts/whats-new-in-1-50',
            'posts/whats-new-in-1-49',
            'posts/whats-new-in-1-48',
            'posts/whats-new-in-1-47',
            'posts/whats-new-in-1-46',
            'posts/whats-new-in-1-45',
            'posts/whats-new-in-1-44',
            'posts/whats-new-in-1-43',
            'posts/whats-new-in-1-42',
            'posts/whats-new-in-1-41',
            'posts/whats-new-in-1-40',
            'posts/whats-new-in-1-39',
            'posts/whats-new-in-1-38',
            'posts/whats-new-in-1-37',
            'posts/whats-new-in-1-36',
            'posts/whats-new-in-1-35',
            'posts/whats-new-in-1-34',
            'posts/whats-new-in-1-33',
            'posts/whats-new-in-1-32',
            'posts/whats-new-in-1-31',
            'posts/whats-new-in-1-30',
            'posts/whats-new-in-1-29',
            'posts/whats-new-in-1-27',
            'posts/codesnip-and-module',
            'posts/hello-world'
          ]
        }
      ]
    })
  ]
})
