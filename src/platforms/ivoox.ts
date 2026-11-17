import { isLocale } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['ivoox.com', 'www.ivoox.com'] }

const feeds = defineFeedUrls(
  'ivoox',
  [
    {
      key: 'podcast',
      main: 'https://feeds.ivoox.com/feed_fg_f{podcastId}_filtro_1.xml',
      aliases: [
        // Served spellings with the same items, under any slug. Claimed, never built.
        'https://feeds.ivoox.com/{slug}_fg_f{podcastId}_filtro_1.xml',
        'https://www.ivoox.com/{slug}_fg_f{podcastId}_filtro_1.xml',
        'https://www.ivoox.com/{locale}/{slug}_fg_f{podcastId}_filtro_1.xml',
      ],
    },
    // A group of shows, and a listener's playlist, under ids only their own pages give.
    { key: 'group', main: 'https://www.ivoox.com/{locale}/feed_fl_{groupId}_{page}.xml' },
    {
      key: 'playlist',
      main: 'https://www.ivoox.com/{locale}/itunes-feed_fp_{playlistId}-_{date}_{page}.xml',
    },
  ],
  { checks: { locale: isLocale } },
)

export const ivoox = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
