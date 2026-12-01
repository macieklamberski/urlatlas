import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['neocities.org', 'www.neocities.org'], tenant: ['neocities.org'] }

const feeds = feedRows([{ key: 'updates', main: 'https://neocities.org/site/{username}.rss' }])

// A site's profile sits on the apex, and the site itself on its own subdomain.
const pages = pageRows([
  { key: 'site', main: 'https://neocities.org/site/{username}{/tail*}' },
  { key: 'site', main: 'https://{username}.neocities.org{/tail*}' },
])

export const neocitiesFeeds = defineFeedUrls('neocities', feeds)

export const neocitiesPages = definePageUrls(pages, { hosts })

export const neocities = definePlatform({
  hosts,
  feeds: neocitiesFeeds,
  pages: neocitiesPages,
})
