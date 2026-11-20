import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['twoday.net'] }

// A blog's skin links its posts feed as `/index.rdf` or `/rss`, the same stories.
const feeds = defineFeedUrls(
  'twoday',
  [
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
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const twoday = {
  hosts,
  feeds,
} satisfies Platform
