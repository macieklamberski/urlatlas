import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { getBrandDomainCheck } from '../utils/urls.js'

const hosts = { exact: [getBrandDomainCheck('dasauge')] }

// The 2026-10-26 relaunch removed the profile feed: `/-{username}?rss` serves the profile page.
// Its row stays so a stored profile feed is still claimed.
const feeds = feedRows([
  { key: 'jobs', main: '{scheme}://{host}/jobs/feed', format: 'atom' },
  { key: 'workspaces', main: '{scheme}://{host}/workspaces/feed', format: 'atom' },
  { key: 'profile', main: '{scheme}://{host}/-{username}/?rss' },
])

// Every page of the site offers the same site-wide feeds.
const pages = pageRows([{ key: 'home', main: '{scheme}://{host}{/tail*}' }])

export const dasaugeFeeds = defineFeedUrls('dasauge', feeds, { hosts })

export const dasaugePages = definePageUrls(pages, { hosts })

export const dasauge = definePlatform({
  hosts,
  feeds: dasaugeFeeds,
  pages: dasaugePages,
})
