import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['parsiblog.com', 'parsiblog.ir'] }

// Parsiblog serves no HTTPS, and a blog serves the same feeds on either domain and on its older
// .aspx paths. A build takes the parsiblog.com rows, the domain every page links its feeds on.
const feeds = feedRows([
  {
    key: 'posts',
    main: 'http://{blog}.parsiblog.com/rss/',
    format: 'rss',
    aliases: ['http://{blog}.parsiblog.com/RSS.aspx', 'http://{blog}.parsiblog.com/Mag/RSS.aspx'],
  },
  {
    key: 'posts',
    main: 'http://{blog}.parsiblog.com/atom/',
    format: 'atom',
    aliases: ['http://{blog}.parsiblog.com/ATOM.aspx'],
  },
  {
    key: 'posts',
    main: 'http://{blog}.parsiblog.ir/rss/',
    format: 'rss',
    aliases: ['http://{blog}.parsiblog.ir/RSS.aspx', 'http://{blog}.parsiblog.ir/Mag/RSS.aspx'],
  },
  {
    key: 'posts',
    main: 'http://{blog}.parsiblog.ir/atom/',
    format: 'atom',
    aliases: ['http://{blog}.parsiblog.ir/ATOM.aspx'],
  },
])

const pages = pageRows([{ key: 'blog', main: 'http://{blog}.{domain}{/tail*}' }])

export const parsiblogFeeds = defineFeedUrls('parsiblog', feeds, {
  hosts,
  lenient: { fixedCase: true },
})

export const parsiblogPages = definePageUrls(pages, { hosts })

export const parsiblog = definePlatform({
  hosts,
  feeds: parsiblogFeeds,
  pages: parsiblogPages,
})
