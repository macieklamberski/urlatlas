import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// An instance on any host is known only by its markup, which a feed URL does not carry, so the
// feeds are built under the instance root and never claimed. A single-user instance serves its
// one blog at the root, so its rows have no blog segment.
const feeds = feedRows([
  { key: 'tag', main: '{scheme}://{host}{/base*}/{blog}/tag:{tag}/feed/' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/tag:{tag}/feed/' },
  { key: 'blog', main: '{scheme}://{host}{/base*}/{blog}/feed/' },
  { key: 'blog', main: '{scheme}://{host}{/base*}/feed/' },
  { key: 'reader', main: '{scheme}://{host}{/base*}/read/feed/' },
])

// A first segment names a blog, and a single-user instance serves its tag, language, page and
// archive routes at the root. An instance is read under its origin, and its stylesheet sits at the
// instance root.
const pages = urlRows([
  { key: 'stylesheet', main: '{scheme}://{host}{/base*}/css/write.css' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/tag:{tag}{/tail*}' },
  { key: 'blog', main: '{scheme}://{host}{/base*}/lang:{lang}{/tail*}' },
  {
    key: 'blog',
    main: '{scheme}://{host}{/base*}/{blog}/page/{page}{/tail*}',
    checks: { page: digitsRegex },
  },
  {
    key: 'blog',
    main: '{scheme}://{host}{/base*}/page/{page}{/tail*}',
    checks: { page: digitsRegex },
  },
  { key: 'blog', main: '{scheme}://{host}{/base*}/archive' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/{blog}/tag:{tag}{/tail*}' },
  // The root of a blog, which its title links, read apart from a post under it. A multi-user blog
  // root ends in a slash, and its spelling without one redirects to it.
  {
    key: 'blog',
    main: '{scheme}://{host}{/base*}/{blog}/',
    variant: 'root',
    lenient: { trailingSlash: false },
  },
  // A single-user post, or a multi-user blog root without its slash, which the URL cannot tell
  // apart, so the row names no blog.
  { key: 'post', main: '{scheme}://{host}{/base*}/{slug}' },
  { key: 'blog', main: '{scheme}://{host}{/base*}/{blog}{/tail*}' },
  { key: 'home', main: '{scheme}://{host}{/base*}' },
])

export const writefreely = definePlatform({
  feeds: defineFeedUrls('writefreely', feeds, { lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { lenient: { trailingSlash: true, textCase: true } }),
})
