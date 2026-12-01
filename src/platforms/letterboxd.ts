import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['letterboxd.com', 'www.letterboxd.com'] }

// A member name holds no dot, so a dotted segment such as robots.txt is a file of the site.
const checks = { username: dotlessRegex }

const feeds = feedRows([
  { key: 'journal', main: 'https://letterboxd.com/journal/rss/' },
  {
    key: 'diary',
    main: 'https://letterboxd.com/{username}/rss/',
    aliases: ['https://embed.letterboxd.com/{username}/rss/'],
  },
])

const pages = pageRows([
  { key: 'journal', main: 'https://letterboxd.com/journal{/tail*}' },
  { key: 'member', main: 'https://letterboxd.com/{username}{/tail*}' },
])

// A resized avatar carries its crop box in the file name.
const favicons = faviconRows([
  {
    key: 'icon',
    main: 'https://a.ltrbxd.com/resized/{+path}-0-1000-0-1000-crop.{extension}{?v}',
    aliases: ['https://a.ltrbxd.com/resized/{+path}-0-{width}-0-{height}-crop.{extension}{?v}'],
  },
])

export const letterboxdFeeds = defineFeedUrls('letterboxd', feeds, { checks })

export const letterboxdPages = definePageUrls(pages, { checks })

export const letterboxdFavicons = defineFaviconUrls('letterboxd', favicons)

export const letterboxd = definePlatform({
  hosts,
  feeds: letterboxdFeeds,
  pages: letterboxdPages,
  favicons: letterboxdFavicons,
})
