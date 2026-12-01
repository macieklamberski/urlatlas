import type { UrlReadOptions } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform, withMethods } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { readPlusAsSpace } from '../utils/values.js'

const hosts = { tenant: ['blogger.de'] }

// `/topics/{topic}/rss` serves the posts feed unfiltered, while `/rss?topic={topic}` narrows it to
// the topic. `/rss?show=all` adds the comments to the posts.
const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/rss',
    aliases: ['{scheme}://{host}/topics/{topic}/rss'],
  },
  { key: 'posts-comments', main: '{scheme}://{host}/rss?show=all' },
  { key: 'topic', main: '{scheme}://{host}/rss?topic={topic}' },
])

const pages = pageRows([
  { key: 'topic', main: '{scheme}://{host}/topics/{topic}{/tail*}' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

const pageTable = definePageUrls(pages, { hosts })

// A topic path writes a space as `+`, as `/topics/Best+of+2006/`, and the topic feed names it in
// the query.
const readPageUrl = (url: string, options?: UrlReadOptions) => {
  return readPlusAsSpace(pageTable.readUrl(url, options), ['topic'])
}

export const bloggerDeFeeds = defineFeedUrls('blogger-de', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})

export const bloggerDePages = withMethods(pageTable, { readUrl: readPageUrl })

export const bloggerDe = definePlatform({
  hosts,
  feeds: bloggerDeFeeds,
  pages: bloggerDePages,
})
