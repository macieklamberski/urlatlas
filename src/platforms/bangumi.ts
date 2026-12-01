import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// `www.bgm.tv` answers a redirect to the same page on the apex.
const hosts = { exact: ['bgm.tv', 'www.bgm.tv', 'bangumi.tv', 'chii.in'] }

const feeds = feedRows([
  {
    key: 'collections',
    main: 'https://bgm.tv/feed/user/{username}/interests',
    aliases: ['{scheme}://{host}/feed/user/{username}/interests'],
  },
  {
    key: 'timeline',
    main: 'https://bgm.tv/feed/user/{username}/timeline',
    aliases: ['{scheme}://{host}/feed/user/{username}/timeline'],
  },
  {
    key: 'blog',
    main: 'https://bgm.tv/feed/blog/all',
    aliases: ['{scheme}://{host}/feed/blog/all'],
  },
])

const pages = pageRows([
  { key: 'user', main: '{scheme}://{host}/user/{username}{/tail*}' },
  { key: 'home', main: '{scheme}://{host}{/tail*}' },
])

export const bangumiFeeds = defineFeedUrls('bangumi', feeds, { hosts })

export const bangumiPages = definePageUrls(pages, { hosts })

export const bangumi = definePlatform({
  hosts,
  feeds: bangumiFeeds,
  pages: bangumiPages,
})
