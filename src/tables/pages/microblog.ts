import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['micro.blog'] }

const pages = urlRows([
  { key: 'category', main: '{scheme}://{username}.{domain}/categories/{category}{/tail*}' },
  { key: 'archive', main: '{scheme}://{username}.{domain}/archive{/tail*}' },
  { key: 'photos', main: '{scheme}://{username}.{domain}/photos{/tail*}' },
  { key: 'blog', main: '{scheme}://{username}.{domain}{/tail*}' },
])

export const microblog = definePageUrls(pages, { hosts, lenient: { textCase: true } })
