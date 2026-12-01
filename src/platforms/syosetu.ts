import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['mypage.syosetu.com'] }

const checks = { writerId: digitsRegex }

const feeds = feedRows([
  { key: 'author', main: 'https://api.syosetu.com/writernovel/{writerId}.Atom' },
  { key: 'activity', main: 'https://api.syosetu.com/writer/{writerId}.Atom' },
  { key: 'all-novels', main: 'https://api.syosetu.com/allnovel.Atom' },
])

const pages = pageRows([{ key: 'writer', main: 'https://mypage.syosetu.com/{writerId}{/tail*}' }])

export const syosetuFeeds = defineFeedUrls('syosetu', feeds, { checks })

export const syosetuPages = definePageUrls(pages, { checks })

export const syosetu = definePlatform({
  hosts,
  feeds: syosetuFeeds,
  pages: syosetuPages,
})
