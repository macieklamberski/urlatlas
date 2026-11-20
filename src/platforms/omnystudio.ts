import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['omny.fm', 'www.omny.fm'] }

// The playlist named `podcast` is the show's own, whose feed is the show feed.
const isNamedPlaylist = (value: string): boolean => {
  return !isAnyOf(value, 'podcast')
}

const checks = { playlist: isNamedPlaylist }

const feeds = [
  {
    key: 'show',
    main: 'https://omny.fm/shows/{show}/playlists/podcast.rss',
    aliases: [
      // Every show feed answers 302 to its playlist here. A named playlist redirects here too,
      // and no URL tells it apart from the show's own.
      'https://www.omnycontent.com/d/playlist/{orgId}/{programId}/{playlistId}/podcast.rss',
    ],
  },
  { key: 'playlist', main: 'https://omny.fm/shows/{show}/playlists/{playlist}.rss' },
] as const

const pages = [] as const

export const omnystudio = {
  hosts,
  feeds: defineFeedUrls('omnystudio', feeds, { checks }),
  pages: defineUrls(pages, { checks }),
} satisfies Platform
