import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// NodeBB is self-hosted and known only by its headers, so nothing in a feed URL names it and the
// table only builds, under the install root the page config names.
const feeds = feedRows([
  { key: 'topic', main: '{scheme}://{host}{/base*}/topic/{topicId}.rss' },
  { key: 'category', main: '{scheme}://{host}{/base*}/category/{categoryId}.rss' },
  { key: 'recent', main: '{scheme}://{host}{/base*}/recent.rss' },
  { key: 'popular', main: '{scheme}://{host}{/base*}/popular.rss' },
])

// A topic and a category are named by their id, digits, under the forum root. Every other page is
// the forum's.
const pages = pageRows([
  {
    key: 'topic',
    main: '{scheme}://{host}{/base*}/category/{categoryId}/topic/{topicId}{/tail*}',
    checks: { categoryId: digitsRegex, topicId: digitsRegex },
  },
  {
    key: 'topic',
    main: '{scheme}://{host}{/base*}/topic/{topicId}{/tail*}',
    checks: { topicId: digitsRegex },
  },
  {
    key: 'category',
    main: '{scheme}://{host}{/base*}/category/{categoryId}{/tail*}',
    checks: { categoryId: digitsRegex },
  },
  { key: 'forum', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const nodebbFeeds = defineFeedUrls('nodebb', feeds)

export const nodebbPages = definePageUrls(pages)

export const nodebb = definePlatform({
  feeds: nodebbFeeds,
  pages: nodebbPages,
})
