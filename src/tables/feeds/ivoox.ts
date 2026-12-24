import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, countryHosts } from '../pages/ivoox.js'

const feeds = feedRows([
  {
    key: 'podcast',
    main: '{scheme}://feeds.ivoox.com/feed_fg_f{podcastId}_filtro_1.xml',
    aliases: [
      // Served spellings with the same items, under any slug. Claimed, never built.
      '{scheme}://feeds.ivoox.com/{slug}_fg_f{podcastId}_filtro_1.xml',
      '{scheme}://www.ivoox.com/{slug}_fg_f{podcastId}_filtro_1.xml',
      '{scheme}://www.ivoox.com/{locale}/{slug}_fg_f{podcastId}_filtro_1.xml',
      // The same feed with no slug at all, the spelling podcast directories list.
      '{scheme}://www.ivoox.com/_fg_f{podcastId}_filtro_1.xml',
      // The country hosts.
      '{scheme}://{host}/{slug}_fg_f{podcastId}_filtro_1.xml',
      '{scheme}://{host}/{locale}/{slug}_fg_f{podcastId}_filtro_1.xml',
      '{scheme}://{host}/_fg_f{podcastId}_filtro_1.xml',
    ],
  },
  // A group of shows, and a listener's playlist, under ids only their own pages give. The same feed
  // answers under a locale, as `/en/`, with the same entries.
  {
    key: 'group',
    main: '{scheme}://www.ivoox.com/feed_fl_{groupId}_{page}.xml',
    aliases: [
      '{scheme}://www.ivoox.com/{locale}/feed_fl_{groupId}_{page}.xml',
      '{scheme}://{host}/feed_fl_{groupId}_{page}.xml',
      '{scheme}://{host}/{locale}/feed_fl_{groupId}_{page}.xml',
    ],
  },
  {
    key: 'playlist',
    main: '{scheme}://www.ivoox.com/itunes-feed_fp_{playlistId}-_{date}_{page}.xml',
    aliases: [
      '{scheme}://www.ivoox.com/{locale}/itunes-feed_fp_{playlistId}-_{date}_{page}.xml',
      '{scheme}://{host}/itunes-feed_fp_{playlistId}-_{date}_{page}.xml',
      '{scheme}://{host}/{locale}/itunes-feed_fp_{playlistId}-_{date}_{page}.xml',
    ],
  },
])

export const ivoox = defineFeedUrls('ivoox', feeds, { hosts: countryHosts, checks })
