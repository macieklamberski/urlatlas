import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'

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

// A product's logo is built from the `logoUuid` of its page. A topic image comes in any shape, and
// imgix crops it to a square.
const favicons = faviconRows([
  // The topics index and a missing topic carry Product Hunt's own logo as their image.
  {
    key: 'placeholder',
    main: 'https://ph-static.imgix.net/product-hunt-logo-horizontal-orange-background.png{?auto}',
  },
  { key: 'icon', main: 'https://ph-files.imgix.net/{logoUuid}', isBuildOnly: true },
  {
    key: 'icon',
    main: 'https://ph-files.imgix.net/{image}?fit=crop&w=256&h=256',
    aliases: ['https://ph-files.imgix.net/{image}{?fit,w,h}'],
  },
])

export const producthunt = definePlatform({
  hosts,
  feeds: defineFeedUrls('producthunt', feeds, { lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { lenient: { trailingSlash: true, textCase: true } }),
  favicons: defineFaviconUrls('producthunt', favicons),
})
