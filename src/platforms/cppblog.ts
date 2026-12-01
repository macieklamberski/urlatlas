import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex, dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['cppblog.com', 'www.cppblog.com'] }

// A category or favorites list page is named by digits, as /category/5356.html.
// A blog name carries no dot, so a dotted first segment is a file of the site.
const checks = { username: dotlessRegex, categoryId: digitsRegex, favoriteId: digitsRegex }

// The https certificate has expired, and every page links its feeds on http at this host, the apex
// too. A rewrite keeps the scheme it is given, since it never writes https down to http.
const feeds = feedRows([
  {
    key: 'category',
    main: '{scheme}://www.cppblog.com/{username}/category/{categoryId}.html/rss',
  },
  {
    key: 'favorites',
    main: '{scheme}://www.cppblog.com/{username}/favorite/{favoriteId}.html/rss',
  },
  { key: 'posts', main: '{scheme}://www.cppblog.com/{username}/rss.aspx' },
  { key: 'comments', main: '{scheme}://www.cppblog.com/{username}/CommentsRSS.aspx' },
])

// A category or favorites list page names its list before `.html`. Any other page under a blog
// is the blog's.
const pages = pageRows([
  { key: 'category', main: 'http://www.cppblog.com/{username}/category/{categoryId}.html{/tail*}' },
  { key: 'favorite', main: 'http://www.cppblog.com/{username}/favorite/{favoriteId}.html{/tail*}' },
  { key: 'blog', main: 'http://www.cppblog.com/{username}{/tail*}' },
])

export const cppblogFeeds = defineFeedUrls('cppblog', feeds, {
  checks,
  lenient: { fixedCase: true },
})

export const cppblogPages = definePageUrls(pages, { checks })

export const cppblog = definePlatform({
  hosts,
  feeds: cppblogFeeds,
  pages: cppblogPages,
})
