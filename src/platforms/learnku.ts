import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['learnku.com', 'www.learnku.com'] }

const feeds = feedRows([
  { key: 'site', main: 'https://learnku.com/feed' },
  { key: 'community', main: 'https://learnku.com/{community}/feed' },
])

const pages = pageRows([
  { key: 'home', main: 'https://learnku.com' },
  { key: 'community', main: 'https://learnku.com/{community}{/tail*}' },
])

export const learnkuFeeds = defineFeedUrls('learnku', feeds)

export const learnkuPages = definePageUrls(pages)

export const learnku = definePlatform({
  hosts,
  feeds: learnkuFeeds,
  pages: learnkuPages,
})
