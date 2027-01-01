import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A section page links no feed of its own. The home page of a region has two feeds besides its
// section's, each with other articles.
const feeds = feedRows([
  { key: 'language', main: '{scheme}://theconversation.com/articles.atom?language={language}' },
  { key: 'site', main: '{scheme}://theconversation.com/articles.atom' },
  {
    key: 'topic',
    main: '{scheme}://theconversation.com/topics/{topic}/articles.atom',
    aliases: ['{scheme}://theconversation.com/{region}/topics/{topic}/articles.atom'],
  },
  {
    key: 'institution',
    main: '{scheme}://theconversation.com/institutions/{institution}/articles.atom',
  },
  { key: 'author', main: '{scheme}://theconversation.com/profiles/{author}/articles.atom' },
  { key: 'column', main: '{scheme}://theconversation.com/columns/{column}.atom' },
  { key: 'home-page', main: '{scheme}://theconversation.com/{region}/home-page.atom' },
  { key: 'region', main: '{scheme}://theconversation.com/{region}/articles.atom' },
  { key: 'section', main: '{scheme}://theconversation.com/{region}/{section}/articles.atom' },
  { key: 'news', main: '{scheme}://theconversation.com/{region}/{section}/news.atom' },
])

export const theConversation = defineFeedUrls('the-conversation', feeds)
