import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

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

const pages = pageRows([])

export const typecho = {
  feeds: defineFeedUrls('typecho', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
