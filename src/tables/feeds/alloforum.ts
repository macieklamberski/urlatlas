import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'
import { hosts } from '../pages/alloforum.js'

// A category id and a subcategory id are digits.
const feedChecks = { categoryId: digitsRegex, subcategoryId: digitsRegex }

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

export const alloforum = defineFeedUrls('alloforum', feeds, { hosts, checks: feedChecks })
