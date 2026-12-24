import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/parsiblog.js'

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

export const parsiblog = defineFeedUrls('parsiblog', feeds, {
  hosts,
  lenient: { textCase: true, tenantWww: true },
})
