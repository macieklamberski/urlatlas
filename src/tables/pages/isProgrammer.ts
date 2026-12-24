import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['is-programmer.com'] }

export const checks = { postId: digitsRegex }

// A post page is /posts/{postId}, with or without `.html`.
const pages = urlRows([
  {
    key: 'post',
    main: '{scheme}://{blog}.{domain}/posts/{postId}{/tail*}',
    aliases: ['{scheme}://{blog}.{domain}/posts/{postId}.html{/tail*}'],
  },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
])

export const isProgrammer = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { textCase: true, tenantWww: false },
})
