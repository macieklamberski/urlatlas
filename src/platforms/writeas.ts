import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['write.as', 'www.write.as'] }

// A blog name carries no dot, so a dotted segment such as robots.txt is a file of the site.
const checks = { username: dotlessRegex }

const feeds = feedRows([
  { key: 'tag', main: 'https://write.as/{username}/tag:{tag}/feed/' },
  { key: 'blog', main: 'https://write.as/{username}/feed/' },
])

const pages = pageRows([
  { key: 'tag', main: 'https://write.as/{username}/tag:{tag}{/tail*}' },
  { key: 'blog', main: 'https://write.as/{username}{/tail*}' },
])

export const writeasFeeds = defineFeedUrls('writeas', feeds, { checks })

export const writeasPages = definePageUrls(pages, { checks })

export const writeas = definePlatform({
  hosts,
  feeds: writeasFeeds,
  pages: writeasPages,
})
