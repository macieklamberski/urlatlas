import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const tenantDomains = ['alloforum.com']

// The subcategory row comes first, since a subcategory feed also fits the category template.
const feeds = definePlatformFeeds(
  [
    {
      key: 'alloforum:subcategory',
      main: '{scheme}://{host}/derniers-sujets-{slug}-c{categoryId}-{subcategorySlug}-s{subcategoryId}.xml',
    },
    {
      key: 'alloforum:category',
      main: '{scheme}://{host}/derniers-sujets-{slug}-c{categoryId}.xml',
    },
    { key: 'alloforum:latest-topics', main: '{scheme}://{host}/derniers-sujets.xml' },
  ],
  { tenantDomains },
)

export const alloforum = {
  tenantDomains,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
