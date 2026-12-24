import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['alloforum.com'] }

const pageChecks = { categoryId: digitsRegex, subcategoryId: digitsRegex, page: digitsRegex }

// A category page ends in its page number. The subcategory row comes first, since a subcategory
// page also fits the category template, and any other page on a forum host is the forum's.
const pages = urlRows([
  {
    key: 'subcategory',
    main: '{scheme}://{forum}.{domain}/{slug}-c{categoryId}-{subcategorySlug}-s{subcategoryId}-{page}.html',
  },
  { key: 'category', main: '{scheme}://{forum}.{domain}/{slug}-c{categoryId}-{page}.html' },
  { key: 'forum', main: '{scheme}://{forum}.{domain}{/tail*}' },
])

export const alloforum = definePageUrls(pages, {
  hosts,
  checks: pageChecks,
  lenient: { textCase: true },
})
