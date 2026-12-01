import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['podomatic.com', 'www.podomatic.com'], tenant: ['podomatic.com'] }

const feeds = feedRows([
  {
    key: 'show',
    main: '{scheme}://{host}/rss2.xml',
    aliases: ['{scheme}://{host}/archive/rss2.xml'],
  },
  // A directory page names its show by the label of the show's host, which the row above reads.
  { key: 'show', main: '{scheme}://{show}.podomatic.com/rss2.xml', isBuildOnly: true },
])

// The directory on the apex lists a show at /podcasts/{show}. The show sits on its own subdomain.
const pages = pageRows([
  { key: 'podcast', main: '{scheme}://{show}.{domain}{/tail*}' },
  { key: 'podcast', main: 'https://www.podomatic.com/podcasts/{show}{/tail*}' },
])

export const podomaticFeeds = defineFeedUrls('podomatic', feeds, {
  hosts: { tenant: hosts.tenant },
})

export const podomaticPages = definePageUrls(pages, { hosts: { tenant: hosts.tenant } })

export const podomatic = definePlatform({
  hosts,
  feeds: podomaticFeeds,
  pages: podomaticPages,
})
