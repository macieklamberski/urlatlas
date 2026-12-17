import { hosts } from '../pages/parsiblog.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// Parsiblog serves no HTTPS, and a blog serves the same feeds on either domain and on its older
// .aspx paths. A build takes the parsiblog.com rows, the domain every page links its feeds on.
const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{blog}.parsiblog.com/rss/',
    format: 'rss',
    aliases: [
      '{scheme}://{blog}.parsiblog.com/RSS.aspx',
      '{scheme}://{blog}.parsiblog.com/Mag/RSS.aspx',
    ],
  },
  {
    key: 'posts',
    main: '{scheme}://{blog}.parsiblog.com/atom/',
    format: 'atom',
    aliases: ['{scheme}://{blog}.parsiblog.com/ATOM.aspx'],
  },
  {
    key: 'posts',
    main: '{scheme}://{blog}.parsiblog.ir/rss/',
    format: 'rss',
    aliases: [
      '{scheme}://{blog}.parsiblog.ir/RSS.aspx',
      '{scheme}://{blog}.parsiblog.ir/Mag/RSS.aspx',
    ],
  },
  {
    key: 'posts',
    main: '{scheme}://{blog}.parsiblog.ir/atom/',
    format: 'atom',
    aliases: ['{scheme}://{blog}.parsiblog.ir/ATOM.aspx'],
  },
])

export const parsiblog = defineFeedUrls('parsiblog', feeds, {
  defaults: { scheme: 'http' },
  hosts,
  lenient: { textCase: true, tenantWww: true },
})
