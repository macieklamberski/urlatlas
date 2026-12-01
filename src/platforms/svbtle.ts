import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['svbtle.com'] }

// A blog on a custom domain is known only by its marker, so its feed is built here but claimed
// only on Svbtle's own domain.
const feeds = feedRows([{ key: 'posts', main: '{scheme}://{host}/feed' }])

// `www.svbtle.com/feed` answers 200 with an HTML page, and `svbtle.com/{user}/feed` does not exist,
// so the platform's own site is no blog.
const pages = pageRows([{ key: 'platform', main: 'https://svbtle.com{/tail*}' }])

export const svbtleFeeds = defineFeedUrls('svbtle', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})

export const svbtlePages = definePageUrls(pages, { hosts })

export const svbtle = definePlatform({
  hosts,
  feeds: svbtleFeeds,
  pages: svbtlePages,
})
