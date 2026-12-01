import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// Mobilizon is self-hosted and known only by its page marker, so nothing in a feed URL names it
// and the table only builds.
const feeds = feedRows([
  { key: 'group', main: '{scheme}://{host}/@{group}/feed/atom' },
  { key: 'instance', main: '{scheme}://{host}/feed/instance/atom' },
])

// Every page outside a group is the instance's.
const pages = pageRows([
  { key: 'group', main: '{scheme}://{host}/@{group}{/tail*}' },
  { key: 'instance', main: '{scheme}://{host}{/tail*}' },
])

export const mobilizonFeeds = defineFeedUrls('mobilizon', feeds)

export const mobilizonPages = definePageUrls(pages)

export const mobilizon = definePlatform({
  feeds: mobilizonFeeds,
  pages: mobilizonPages,
})
