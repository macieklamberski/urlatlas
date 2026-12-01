import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = {
  tenant: [
    'air-nifty.com',
    'cocolog-nifty.com',
    'cocolog-tnc.com',
    'cocolog-wbs.com',
    'moe-nifty.com',
    'tea-nifty.com',
    'txt-nifty.com',
    'way-nifty.com',
  ],
}

// A blog path holds no dot: a first segment with one is an uploaded file or the `.shared` assets.
const blogRegex = /^[^/.]+$/

const checks = { blog: blogRegex }

const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/{blog}/atom.xml', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}/{blog}/index.rdf', format: 'rdf' },
  { key: 'posts', main: '{scheme}://{host}/{blog}/rss.xml', format: 'rss' },
  // A blog's newest comments, which its skin names `comment-index.rdf` or `comments.xml`.
  // `resolve` cannot tell which one a blog serves, so it builds both.
  { key: 'comments', main: '{scheme}://{host}/{blog}/comment-index.rdf', format: 'rdf' },
  { key: 'comments', main: '{scheme}://{host}/{blog}/comments.xml', format: 'rss' },
])

// A first segment names one of the account's blogs, and the home page names none.
const pages = pageRows([
  { key: 'blog', main: '{scheme}://{host}/{blog}{/tail*}' },
  { key: 'home', main: '{scheme}://{host}{/tail*}' },
])

export const cocologFeeds = defineFeedUrls('cocolog', feeds, { hosts, checks })

export const cocologPages = definePageUrls(pages, { hosts, checks })

export const cocolog = definePlatform({
  hosts,
  feeds: cocologFeeds,
  pages: cocologPages,
})
