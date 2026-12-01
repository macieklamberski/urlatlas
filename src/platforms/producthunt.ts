import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['producthunt.com', 'www.producthunt.com'] }

// The feed narrows to one topic under `category`, which takes the slug of a /topics/ page.
const feeds = feedRows([
  { key: 'products', main: 'https://www.producthunt.com/feed' },
  { key: 'category', main: 'https://www.producthunt.com/feed?category={category}' },
])

const pages = pageRows([
  { key: 'product', main: 'https://www.producthunt.com/products/{slug}{/tail*}' },
  { key: 'topic', main: 'https://www.producthunt.com/topics/{topic}' },
  { key: 'home', main: 'https://www.producthunt.com{/tail*}' },
])

export const producthunt = definePlatform({
  hosts,
  feeds: defineFeedUrls('producthunt', feeds, { lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { lenient: { trailingSlash: true } }),
})
