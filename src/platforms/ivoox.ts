import { getPathSegments, isLocale } from 'trousse'
import type { Platform, PlatformFeedTable } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const hosts = ['ivoox.com', 'www.ivoox.com']

const feeds = definePlatformFeeds([
  { key: 'ivoox:podcast', template: 'https://feeds.ivoox.com/feed_fg_f{podcastId}_filtro_1.xml' },
  // Served spellings with the same items, under any slug. Claimed, never built.
  {
    key: 'ivoox:podcast',
    template: 'https://feeds.ivoox.com/{slug}_fg_f{podcastId}_filtro_1.xml',
    isAlias: true,
  },
  {
    key: 'ivoox:podcast',
    template: 'https://www.ivoox.com/{slug}_fg_f{podcastId}_filtro_1.xml',
    isAlias: true,
  },
  {
    key: 'ivoox:podcast',
    template: 'https://www.ivoox.com/{locale}/{slug}_fg_f{podcastId}_filtro_1.xml',
    isAlias: true,
  },
  // A group of shows, and a listener's playlist, under ids only their own pages give.
  { key: 'ivoox:group', template: 'https://www.ivoox.com/{locale}/feed_fl_{groupId}_{page}.xml' },
  {
    key: 'ivoox:playlist',
    template: 'https://www.ivoox.com/{locale}/itunes-feed_fp_{playlistId}-_{date}_{page}.xml',
  },
])

// A segment before the feed is a locale only in its own form.
const getFeedHint: PlatformFeedTable['getFeedHint'] = (url) => {
  const [locale, feed] = getPathSegments(url)

  if (feed && !isLocale(locale)) {
    return
  }

  return feeds.getFeedHint(url)
}

export const ivoox = {
  hosts,
  feeds,
  getFeedHint,
} satisfies Platform
