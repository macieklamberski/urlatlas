import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['twoday.net'] }

// A blog's skin links its posts feed as `/index.rdf` or `/rss`, the same stories.
const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/rss',
    aliases: ['{scheme}://{host}/index.rdf', '{scheme}://{host}/rss.xml'],
  },
  // The same stories with shorter text, which some skins serve.
  { key: 'summary', main: '{scheme}://{host}/summary.rdf' },
  {
    key: 'topic',
    main: '{scheme}://{host}/topics/{topic}/index.rdf',
    aliases: ['{scheme}://{host}/topics/{topic}/rss'],
  },
  // Every blog serves its newest comments, and its stories by their newest comment.
  { key: 'comments', main: '{scheme}://{host}/latestcomments.rdf' },
  { key: 'commented', main: '{scheme}://{host}/comments.rdf' },
])

const pages = pageRows([
  { key: 'topic', main: '{scheme}://{host}/topics/{topic}/{*}' },
  { key: 'blog', main: '{scheme}://{host}/{*}' },
])

export const twoday = {
  hosts,
  feeds: defineFeedUrls('twoday', feeds, { hosts }),
  pages: defineUrls(pages, { hosts, isFallThrough: true }),
} satisfies Platform
