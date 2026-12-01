import { isLocale } from 'trousse'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['ivoox.com', 'www.ivoox.com'] }

const checks = { locale: isLocale }

const feeds = feedRows([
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
  // A group of shows, and a listener's playlist, under ids only their own pages give. The same feed
  // answers under a locale, as `/en/`, with the same entries.
  {
    key: 'group',
    main: 'https://www.ivoox.com/feed_fl_{groupId}_{page}.xml',
    aliases: ['https://www.ivoox.com/{locale}/feed_fl_{groupId}_{page}.xml'],
  },
  {
    key: 'playlist',
    main: 'https://www.ivoox.com/itunes-feed_fp_{playlistId}-_{date}_{page}.xml',
    aliases: ['https://www.ivoox.com/{locale}/itunes-feed_fp_{playlistId}-_{date}_{page}.xml'],
  },
])

// A show's page ends in `_sq_f{podcastId}_{page}.html` and an episode's in
// `_rf_{episodeId}_{page}.html`, under any slug.
const pages = pageRows([
  {
    key: 'podcast',
    main: 'https://www.ivoox.com/{slug}_sq_f{podcastId}_{page}.html',
    aliases: ['https://www.ivoox.com/{locale}/{slug}_sq_f{podcastId}_{page}.html'],
    checks: { podcastId: digitsRegex, page: digitsRegex },
  },
  {
    key: 'episode',
    main: 'https://www.ivoox.com/{slug}_rf_{episodeId}_{page}.html',
    aliases: ['https://www.ivoox.com/{locale}/{slug}_rf_{episodeId}_{page}.html'],
    checks: { episodeId: digitsRegex, page: digitsRegex },
  },
])

export const ivooxFeeds = defineFeedUrls('ivoox', feeds, { checks })

export const ivooxPages = definePageUrls(pages, { checks })

export const ivoox = definePlatform({
  hosts,
  feeds: ivooxFeeds,
  pages: ivooxPages,
})
