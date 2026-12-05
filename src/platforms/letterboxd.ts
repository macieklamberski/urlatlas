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
  // A films page reads as its member's page, and carries the member's avatar.
  { key: 'films', main: 'https://letterboxd.com/{username}/films/', isBuildOnly: true },
])

// A resized avatar carries its crop box in the file name.
// A member without an avatar shows the default avatar, its file named by size and build hash, as
// `avatar48-DSi8lXxI.png`.
const favicons = faviconRows([
  { key: 'placeholder', main: 'https://s.ltrbxd.com/static/img/avatar{size}-{hash}.png' },
  {
    key: 'icon',
    main: 'https://a.ltrbxd.com/resized/{+path}-0-1000-0-1000-crop.{extension}{?v}',
    aliases: ['https://a.ltrbxd.com/resized/{+path}-0-{width}-0-{height}-crop.{extension}{?v}'],
  },
])

export const letterboxd = definePlatform({
  hosts,
  feeds: defineFeedUrls('letterboxd', feeds, { checks }),
  pages: definePageUrls(pages, { checks, lenient: { textCase: true } }),
  favicons: defineFaviconUrls('letterboxd', favicons),
})
