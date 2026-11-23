import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex, dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['cppblog.com', 'www.cppblog.com'] }

// A category or favorites list page is named by digits, as /category/5356.html.
// A blog name carries no dot, so a dotted first segment is a file of the site.
const checks = { username: dotlessRegex, categoryId: digitsRegex, favoriteId: digitsRegex }

// The https certificate has expired, and every page links its feeds at this origin, the apex too.
const feeds = feedRows([
  {
    key: 'category',
    main: 'http://www.cppblog.com/{username}/category/{categoryId}.html/rss',
  },
  {
    key: 'favorites',
    main: 'http://www.cppblog.com/{username}/favorite/{favoriteId}.html/rss',
  },
  { key: 'posts', main: 'http://www.cppblog.com/{username}/rss.aspx' },
  { key: 'comments', main: 'http://www.cppblog.com/{username}/CommentsRSS.aspx' },
])

// A category or favorites list page names its list before `.html`. Any other page under a blog
// is the blog's.
const pages = pageRows([
  { key: 'category', main: 'http://www.cppblog.com/{username}/category/{categoryId}.html/{*}' },
  { key: 'favorite', main: 'http://www.cppblog.com/{username}/favorite/{favoriteId}.html/{*}' },
  { key: 'blog', main: 'http://www.cppblog.com/{username}/{*}' },
])

export const cppblog = {
  hosts,
  feeds: defineFeedUrls('cppblog', feeds, { checks }),
  pages: defineUrls(pages, { checks, isFallThrough: true }),
} satisfies Platform
