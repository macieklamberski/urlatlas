import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/twoday.js'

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

export const twoday = defineFeedUrls('twoday', feeds, {
  hosts,
  lenient: { trailingSlash: true, textCase: true },
})
