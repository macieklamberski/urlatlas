import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = {
  tenant: [
    'hatenablog.com',
    'hatenablog.jp',
    'hateblo.jp',
    'hatenadiary.com',
    'hatenadiary.jp',
    'hatenadiary.org',
  ],
}

const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/rss', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}/feed', format: 'atom' },
  {
    key: 'category',
    main: '{scheme}://{host}/rss/category/{category}',
    format: 'rss',
  },
  {
    key: 'category',
    main: '{scheme}://{host}/feed/category/{category}',
    format: 'atom',
  },
  { key: 'author', main: '{scheme}://{host}/rss/author/{author}', format: 'rss' },
  { key: 'author', main: '{scheme}://{host}/feed/author/{author}', format: 'atom' },
])

const pages = pageRows([
  { key: 'category', main: '{scheme}://{host}/archive/category/{category}{/tail*}' },
  { key: 'author', main: '{scheme}://{host}/archive/author/{author}{/tail*}' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const hatenablogFeeds = defineFeedUrls('hatenablog', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})

export const hatenablogPages = definePageUrls(pages, { hosts })

export const hatenablog = definePlatform({
  hosts,
  feeds: hatenablogFeeds,
  pages: hatenablogPages,
})
