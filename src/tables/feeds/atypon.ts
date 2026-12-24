import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/atypon.js'

// The journal feed is also served at `showFeed/feed`, and on Taylor & Francis at
// `/feed/rss/{code}`. Wiley's journal pages link `/feed/{code}/most-recent`. Wiley serves its
// journal and most cited feeds as RSS and every other feed as RSS 1.0, so its journal row comes
// before the row of every host.
const feeds = feedRows([
  {
    key: 'journal',
    main: '{scheme}://onlinelibrary.wiley.com/feed/{code}/most-recent',
    format: 'rss',
    aliases: [
      '{scheme}://onlinelibrary.wiley.com/action/showFeed?type=etoc&feed=rss&jc={code}',
      '{scheme}://onlinelibrary.wiley.com/action/showFeed/feed?type=etoc&jc={code}',
    ],
  },
  {
    key: 'journal',
    main: '{scheme}://{host}/action/showFeed?type=etoc&feed=rss&jc={code}',
    format: 'rdf',
    aliases: ['{scheme}://{host}/action/showFeed/feed?type=etoc&jc={code}'],
  },
  // Taylor & Francis's spelling writes its host, which the row above takes from the URL.
  { key: 'journal', main: '{scheme}://www.tandfonline.com/feed/rss/{code}', format: 'rdf' },
  {
    key: 'most-cited',
    main: '{scheme}://onlinelibrary.wiley.com/feed/{code}/most-cited',
    format: 'rss',
    aliases: [
      '{scheme}://onlinelibrary.wiley.com/action/showMostCitedArticlesFeed?journalCode={code}',
    ],
  },
  {
    key: 'ahead-of-print',
    main: '{scheme}://{host}/action/showFeed?type=axatoc&feed=rss&jc={code}',
    format: 'rdf',
    aliases: ['{scheme}://{host}/action/showFeed/feed?type=axatoc&jc={code}'],
  },
  // Removal candidate: a feed of the reader's own search.
  // A saved search or a topic feed names its query in values no page URL gives.
  {
    key: 'search',
    main: '{scheme}://{host}/action/showFeed?type=search&feed=rss&query={query}',
    format: 'rdf',
    aliases: ['{scheme}://{host}/action/showFeed/feed?type=search&query={query}'],
  },
  {
    key: 'topic',
    main: '{scheme}://{host}/action/showFeed?type=searchTopic&taxonomyCode={taxonomy}&tagCode={tag}',
  },
])

export const atypon = defineFeedUrls('atypon', feeds, { hosts, checks })
