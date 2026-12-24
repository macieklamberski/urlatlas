import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// The wiki also serves its rss10.xml at /rss, a spelling feeds are stored under but never built.
const feeds = feedRows([
  {
    key: 'updated-pages',
    main: '{scheme}://w.atwiki.jp/{wiki}/rss10.xml',
    format: 'rdf',
    aliases: ['{scheme}://w.atwiki.jp/{wiki}/rss'],
  },
  { key: 'updated-pages', main: '{scheme}://w.atwiki.jp/{wiki}/feed.atom', format: 'atom' },
  { key: 'new-pages', main: '{scheme}://w.atwiki.jp/{wiki}/rss10_new.xml', format: 'rdf' },
])

export const atwiki = defineFeedUrls('atwiki', feeds)
