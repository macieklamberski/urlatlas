import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { wordRegex } from '../utils/urls.js'

const hosts = {
  exact: [
    'ascelibrary.org',
    'dl.acm.org',
    'epubs.siam.org',
    'journals.sagepub.com',
    'onlinelibrary.wiley.com',
    'pubsonline.informs.org',
    'www.healthaffairs.org',
    'www.journals.uchicago.edu',
    'www.liebertpub.com', // Redirects every journal path to journals.sagepub.com
    'www.nejm.org',
    'www.science.org',
    'www.tandfonline.com',
  ],
}

// A journal code is letters, digits and underscores, as `tprs20` and `15406261`.
const checks = { code: wordRegex }

// The journal feed is also served at `showFeed/feed`, and on Taylor & Francis at
// `/feed/rss/{code}`. Wiley's journal pages link `/feed/{code}/most-recent`. Wiley serves its
// journal and most cited feeds as RSS and every other feed as RSS 1.0, so its journal row comes
// before the row of every host.
const feeds = feedRows([
  {
    key: 'journal',
    main: 'https://onlinelibrary.wiley.com/feed/{code}/most-recent',
    format: 'rss',
    aliases: [
      'https://onlinelibrary.wiley.com/action/showFeed?type=etoc&feed=rss&jc={code}',
      'https://onlinelibrary.wiley.com/action/showFeed/feed?type=etoc&jc={code}',
    ],
  },
  {
    key: 'journal',
    main: '{scheme}://{host}/action/showFeed?type=etoc&feed=rss&jc={code}',
    format: 'rdf',
    aliases: ['{scheme}://{host}/action/showFeed/feed?type=etoc&jc={code}'],
  },
  // Taylor & Francis's spelling writes its host, which the row above takes from the URL.
  { key: 'journal', main: 'https://www.tandfonline.com/feed/rss/{code}', format: 'rdf' },
  {
    key: 'most-cited',
    main: 'https://onlinelibrary.wiley.com/feed/{code}/most-cited',
    format: 'rss',
    aliases: [
      'https://onlinelibrary.wiley.com/action/showMostCitedArticlesFeed?journalCode={code}',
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

// Wiley serves a most cited feed beside the feeds of every host.
const pages = pageRows([
  {
    key: 'wiley-journal',
    main: 'https://onlinelibrary.wiley.com/toc/{code}{/tail*}',
    aliases: [
      'https://onlinelibrary.wiley.com/journal/{code}{/tail*}',
      'https://onlinelibrary.wiley.com/journals/{code}{/tail*}',
      'https://onlinelibrary.wiley.com/loi/{code}{/tail*}',
      'https://onlinelibrary.wiley.com/home/{code}{/tail*}',
    ],
  },
  {
    key: 'journal',
    main: '{scheme}://{host}/toc/{code}{/tail*}',
    aliases: [
      '{scheme}://{host}/journal/{code}{/tail*}',
      '{scheme}://{host}/journals/{code}{/tail*}',
      '{scheme}://{host}/loi/{code}{/tail*}',
      '{scheme}://{host}/home/{code}{/tail*}',
    ],
  },
])

export const atyponFeeds = defineFeedUrls('atypon', feeds, { hosts, checks })

export const atyponPages = definePageUrls(pages, { hosts, checks })

export const atypon = definePlatform({
  hosts,
  feeds: atyponFeeds,
  pages: atyponPages,
})
