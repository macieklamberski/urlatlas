import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['alloforum.com'] }

// The subcategory row comes first, since a subcategory feed also fits the category template.
const feeds = defineFeedUrls(
  'alloforum',
  [
    {
      key: 'subcategory',
      main: '{scheme}://{host}/derniers-sujets-{slug}-c{categoryId}-{subcategorySlug}-s{subcategoryId}.xml',
    },
    {
      key: 'category',
      main: '{scheme}://{host}/derniers-sujets-{slug}-c{categoryId}.xml',
    },
    { key: 'latest-topics', main: '{scheme}://{host}/derniers-sujets.xml' },
  ],
  // A subcategory id is digits.
  {
    hosts,
    checks: { subcategoryId: digitsRegex },
  },
)

export const alloforum = {
  hosts,
  feeds,
} satisfies Platform
