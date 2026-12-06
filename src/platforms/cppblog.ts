import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { digitsRegex, dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['cppblog.com', 'www.cppblog.com'] }

// A category or favorites list page is named by digits, as /category/5356.html.
// A blog name carries no dot, so a dotted first segment is a file of the site.
const checks = { username: dotlessRegex, categoryId: digitsRegex, favoriteId: digitsRegex }

// The https certificate has expired, and every page links its feeds on http at this host, the apex
// too. A rewrite keeps the scheme it is given, since it never writes https down to http.
const feeds = feedRows([
  // A build writes http whatever the page's scheme, since https fails TLS.
  {
    key: 'category',
    main: 'http://www.cppblog.com/{username}/category/{categoryId}.html/rss',
    isBuildOnly: true,
  },
  {
    key: 'favorites',
    main: 'http://www.cppblog.com/{username}/favorite/{favoriteId}.html/rss',
    isBuildOnly: true,
  },
  { key: 'posts', main: 'http://www.cppblog.com/{username}/rss.aspx', isBuildOnly: true },
  {
    key: 'comments',
    main: 'http://www.cppblog.com/{username}/CommentsRSS.aspx',
    isBuildOnly: true,
  },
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
const pages = urlRows([
  { key: 'category', main: 'http://www.cppblog.com/{username}/category/{categoryId}.html{/tail*}' },
  { key: 'favorite', main: 'http://www.cppblog.com/{username}/favorite/{favoriteId}.html{/tail*}' },
  { key: 'blog', main: 'http://www.cppblog.com/{username}{/tail*}' },
])

export const cppblog = definePlatform({
  hosts,
  feeds: defineFeedUrls('cppblog', feeds, { checks, lenient: { textCase: true } }),
  pages: definePageUrls(pages, { checks, lenient: { textCase: true } }),
})
