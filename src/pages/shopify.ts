import { isLocale } from 'trousse'
import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

export const hosts = { tenant: ['myshopify.com'] }

export const checks = { locale: isLocale }

// A store on its own domain is read under its origin. A market serves its pages under a locale
// folder, as `/en-us/blogs/news`. A handle or a tag holds no dot, so `.atom` is the feed's format.
const pages = urlRows([
  { key: 'blog-tag', main: '{scheme}://{host}/{locale}/blogs/{handle}/tagged/{tag}.atom' },
  {
    key: 'blog-tag',
    main: '{scheme}://{host}/{locale}/blogs/{handle}/tagged/{tag}{/tail*}',
    checks: { tag: dotlessRegex },
  },
  { key: 'blog', main: '{scheme}://{host}/{locale}/blogs/{handle}.atom' },
  {
    key: 'blog',
    main: '{scheme}://{host}/{locale}/blogs/{handle}{/tail*}',
    checks: { handle: dotlessRegex },
  },
  { key: 'blog-tag', main: '{scheme}://{host}/blogs/{handle}/tagged/{tag}.atom' },
  {
    key: 'blog-tag',
    main: '{scheme}://{host}/blogs/{handle}/tagged/{tag}{/tail*}',
    checks: { tag: dotlessRegex },
  },
  { key: 'blog', main: '{scheme}://{host}/blogs/{handle}.atom' },
  {
    key: 'blog',
    main: '{scheme}://{host}/blogs/{handle}{/tail*}',
    checks: { handle: dotlessRegex },
  },
])

export const shopify = definePageUrls(pages, { hosts, checks, lenient: { textCase: true } })
