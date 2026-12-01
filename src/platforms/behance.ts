import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { wordOrHyphenRegex } from '../utils/urls.js'

const hosts = { exact: ['behance.net', 'www.behance.net'] }

const feeds = feedRows([
  { key: 'portfolio', main: 'https://www.behance.net/feeds/user?username={username}' },
  { key: 'projects', main: 'https://www.behance.net/feeds/projects' },
])

// A site route reads as the home page before a user of its name does: a search page shares the tab
// names, as /search/projects. A profile tab names its user, and every other page reads as the
// home page.
const pages = pageRows([
  {
    key: 'home',
    main: 'https://www.behance.net/galleries',
    aliases: ['https://www.behance.net/search', 'https://www.behance.net/search/{section}'],
  },
  {
    key: 'profile',
    main: 'https://www.behance.net/{username}',
    aliases: [
      'https://www.behance.net/{username}/analytics',
      'https://www.behance.net/{username}/appreciated',
      'https://www.behance.net/{username}/followers',
      'https://www.behance.net/{username}/following',
      'https://www.behance.net/{username}/info',
      'https://www.behance.net/{username}/moodboards',
      'https://www.behance.net/{username}/projects',
      'https://www.behance.net/{username}/resume',
      'https://www.behance.net/{username}/services',
    ],
    checks: { username: wordOrHyphenRegex },
  },
  { key: 'home', main: 'https://www.behance.net{/tail*}' },
])

export const behanceFeeds = defineFeedUrls('behance', feeds)

export const behancePages = definePageUrls(pages, { lenient: { trailingSlash: true } })

export const behance = definePlatform({
  hosts,
  feeds: behanceFeeds,
  pages: behancePages,
})
