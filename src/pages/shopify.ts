import { isLocale } from 'trousse'
import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { noLeadingDotRegex } from '../utils/urls.js'

export const hosts = { tenant: ['myshopify.com'] }

export const checks = { locale: isLocale }

// A store on its own domain is read under its origin. A market serves its pages under a locale
// folder, as `/en-us/blogs/news`.
const pages = urlRows([
  {
    key: 'blog-tag',
    main: '{scheme}://{host}/{locale}/blogs/{handle}/tagged/{tag}{/tail*}',
    aliases: ['{scheme}://{host}/{locale}/blogs/{handle}/tagged/{tag}.atom'],
  },
  {
    key: 'blog',
    main: '{scheme}://{host}/{locale}/blogs/{handle}{/tail*}',
    aliases: ['{scheme}://{host}/{locale}/blogs/{handle}.atom'],
  },
  {
    key: 'blog-tag',
    main: '{scheme}://{host}/blogs/{handle}/tagged/{tag}{/tail*}',
    aliases: ['{scheme}://{host}/blogs/{handle}/tagged/{tag}.atom'],
  },
  {
    key: 'blog',
    main: '{scheme}://{host}/blogs/{handle}{/tail*}',
    aliases: ['{scheme}://{host}/blogs/{handle}.atom'],
  },
])

// A bare `.atom` names no blog and no tag.
export const shopify = definePageUrls(pages, {
  hosts,
  checks: { ...checks, handle: noLeadingDotRegex, tag: noLeadingDotRegex },
  lenient: { textCase: true },
})
