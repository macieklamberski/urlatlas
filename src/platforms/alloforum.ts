import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['alloforum.com'] }

// A subcategory id is digits.
const checks = { subcategoryId: digitsRegex }

// The subcategory row comes first, since a subcategory feed also fits the category template.
const feeds = [
  {
    key: 'subcategory',
    main: '{scheme}://{host}/derniers-sujets-{slug}-c{categoryId}-{subcategorySlug}-s{subcategoryId}.xml',
  },
  {
    key: 'category',
    main: '{scheme}://{host}/derniers-sujets-{slug}-c{categoryId}.xml',
  },
  { key: 'latest-topics', main: '{scheme}://{host}/derniers-sujets.xml' },
] as const

const pages = [] as const

export const alloforum = {
  hosts,
  feeds: defineFeedUrls('alloforum', feeds, { hosts, checks }),
  pages: defineUrls(pages, { hosts, checks }),
} satisfies Platform
