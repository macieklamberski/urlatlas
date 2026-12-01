import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const checks = { page: digitsRegex }

// A blog on any host is known only by its theme or plugin assets, which a feed URL does not carry,
// so the feeds are built under the site root and never claimed. A page path keeps its trailing
// slash, as `/archives/13/`, or its lack of one, as `/archives/13.html`, so each has its own row.
// The posts and comments feeds read either slash spelling, and the page rows keep theirs.
const feeds = feedRows([
  // The `/index.php` spelling answers whether or not the site rewrites URLs, the short one only
  // when it does, so a site without rewriting gets its feeds through the script.
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/feed/',
    format: 'rss',
    aliases: ['{scheme}://{host}{/base*}/index.php/feed/'],
    lenient: { trailingSlash: true },
  },
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/feed/rss/',
    format: 'rdf',
    aliases: ['{scheme}://{host}{/base*}/index.php/feed/rss/'],
    lenient: { trailingSlash: true },
  },
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/feed/atom/',
    format: 'atom',
    aliases: ['{scheme}://{host}{/base*}/index.php/feed/atom/'],
    lenient: { trailingSlash: true },
  },
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/feed/comments/',
    format: 'rss',
    aliases: ['{scheme}://{host}{/base*}/index.php/feed/comments/'],
    lenient: { trailingSlash: true },
  },
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/feed/rss/comments/',
    format: 'rdf',
    aliases: ['{scheme}://{host}{/base*}/index.php/feed/rss/comments/'],
    lenient: { trailingSlash: true },
  },
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/feed/atom/comments/',
    format: 'atom',
    aliases: ['{scheme}://{host}{/base*}/index.php/feed/atom/comments/'],
    lenient: { trailingSlash: true },
  },
  {
    key: 'page',
    main: '{scheme}://{host}{/base*}/feed{/directory*}/',
    format: 'rss',
    aliases: ['{scheme}://{host}{/base*}/index.php/feed{/directory*}/'],
  },
  {
    key: 'page',
    main: '{scheme}://{host}{/base*}/feed{/path*}',
    format: 'rss',
    aliases: ['{scheme}://{host}{/base*}/index.php/feed{/path*}'],
  },
  {
    key: 'page',
    main: '{scheme}://{host}{/base*}/feed/rss{/directory*}/',
    format: 'rdf',
    aliases: ['{scheme}://{host}{/base*}/index.php/feed/rss{/directory*}/'],
  },
  {
    key: 'page',
    main: '{scheme}://{host}{/base*}/feed/rss{/path*}',
    format: 'rdf',
    aliases: ['{scheme}://{host}{/base*}/index.php/feed/rss{/path*}'],
  },
  {
    key: 'page',
    main: '{scheme}://{host}{/base*}/feed/atom{/directory*}/',
    format: 'atom',
    aliases: ['{scheme}://{host}{/base*}/index.php/feed/atom{/directory*}/'],
  },
  {
    key: 'page',
    main: '{scheme}://{host}{/base*}/feed/atom{/path*}',
    format: 'atom',
    aliases: ['{scheme}://{host}{/base*}/index.php/feed/atom{/path*}'],
  },
])

// A theme or plugin asset sits under the site root, as `/blog/usr/themes/default/style.css`, so its
// URL gives the root every page is read under. The home page and its later pages serve the posts
// feed, and a site without URL rewriting routes every page through `/index.php`.
const pages = pageRows([
  { key: 'asset', main: '{scheme}://{host}{/base*}/usr/themes{/tail*}' },
  { key: 'asset', main: '{scheme}://{host}{/base*}/usr/plugins{/tail*}' },
  { key: 'home', main: '{scheme}://{host}{/base*}/index.php' },
  { key: 'home', main: '{scheme}://{host}{/base*}/index.php/page/{page}' },
  { key: 'home', main: '{scheme}://{host}{/base*}/index.php/page/{page}/' },
  { key: 'page', main: '{scheme}://{host}{/base*}/index.php{/directory*}/' },
  { key: 'page', main: '{scheme}://{host}{/base*}/index.php{/path*}' },
  { key: 'home', main: '{scheme}://{host}{/base*}' },
  { key: 'home', main: '{scheme}://{host}{/base*}/page/{page}' },
  { key: 'home', main: '{scheme}://{host}{/base*}/page/{page}/' },
  { key: 'page', main: '{scheme}://{host}{/base*}{/directory*}/' },
  { key: 'page', main: '{scheme}://{host}{/base*}{/path*}' },
])

export const typechoFeeds = defineFeedUrls('typecho', feeds)

export const typechoPages = definePageUrls(pages, { checks, lenient: { fixedCase: true } })

export const typecho = definePlatform({
  feeds: typechoFeeds,
  pages: typechoPages,
})
