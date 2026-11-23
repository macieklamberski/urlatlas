import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['alloforum.com'] }

// A category id and a subcategory id are digits.
const checks = { categoryId: digitsRegex, subcategoryId: digitsRegex }

// The subcategory row comes first, since a subcategory feed also fits the category template.
const feeds = feedRows([
  {
    key: 'subcategory',
    main: '{scheme}://{host}/derniers-sujets-{slug}-c{categoryId}-{subcategorySlug}-s{subcategoryId}.xml',
  },
  {
    key: 'category',
    main: '{scheme}://{host}/derniers-sujets-{slug}-c{categoryId}.xml',
  },
  { key: 'latest-topics', main: '{scheme}://{host}/derniers-sujets.xml' },
])

const pages = pageRows([])

export const alloforum = {
  hosts,
  feeds: defineFeedUrls('alloforum', feeds, { hosts, checks }),
  pages: definePageUrls(pages, { hosts, checks }),
} satisfies Platform
