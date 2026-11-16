import { definePlatformFeeds } from '../feeds.js'

const domains = ['alloforum.com']

// The subcategory row comes first, since a subcategory feed also fits the category template.
const feeds = definePlatformFeeds(
  [
    {
      key: 'alloforum:subcategory',
      template:
        '{scheme}://{host}/derniers-sujets-{slug}-c{categoryId}-{subcategorySlug}-s{subcategoryId}.xml',
    },
    {
      key: 'alloforum:category',
      template: '{scheme}://{host}/derniers-sujets-{slug}-c{categoryId}.xml',
    },
    { key: 'alloforum:latest-topics', template: '{scheme}://{host}/derniers-sujets.xml' },
  ],
  { domains },
)

export const alloforum = {
  domains,
  feeds,
  getFeedHint: feeds.getFeedHint,
}
