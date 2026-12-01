import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['twoday.net'] }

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
  { key: 'topic', main: '{scheme}://{blog}.{domain}/topics/{topic}{/tail*}' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
])

export const twodayFeeds = defineFeedUrls('twoday', feeds, {
  hosts,
  lenient: { trailingSlash: true, fixedCase: true },
})

export const twodayPages = definePageUrls(pages, { hosts })

export const twoday = definePlatform({
  hosts,
  feeds: twodayFeeds,
  pages: twodayPages,
})
