import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenant: ['alloforum.com'] }

// A category id and a subcategory id are digits.
const feedChecks = { categoryId: digitsRegex, subcategoryId: digitsRegex }

const pageChecks = { categoryId: digitsRegex, subcategoryId: digitsRegex, page: digitsRegex }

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

// A category page ends in its page number. The subcategory row comes first, since a subcategory
// page also fits the category template, and any other page on a forum host is the forum's.
const pages = pageRows([
  {
    key: 'subcategory',
    main: '{scheme}://{forum}.{domain}/{slug}-c{categoryId}-{subcategorySlug}-s{subcategoryId}-{page}.html',
  },
  { key: 'category', main: '{scheme}://{forum}.{domain}/{slug}-c{categoryId}-{page}.html' },
  { key: 'forum', main: '{scheme}://{forum}.{domain}{/tail*}' },
])

export const alloforumFeeds = defineFeedUrls('alloforum', feeds, { hosts, checks: feedChecks })

export const alloforumPages = definePageUrls(pages, { hosts, checks: pageChecks })

export const alloforum = definePlatform({
  hosts,
  feeds: alloforumFeeds,
  pages: alloforumPages,
})
