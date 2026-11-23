import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['omny.fm', 'www.omny.fm'] }

const feeds = feedRows([
  // Before the playlist row, so the show feed never reads as a playlist named podcast.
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
])

// A show's own playlist is named podcast, and its feed is the show feed.
const pages = pageRows([
  { key: 'show', main: 'https://omny.fm/shows/{show}/playlists/podcast/{*}' },
  { key: 'playlist', main: 'https://omny.fm/shows/{show}/playlists/{playlist}/{*}' },
  { key: 'show', main: 'https://omny.fm/shows/{show}/{*}' },
])

export const omnystudio = {
  hosts,
  feeds: defineFeedUrls('omnystudio', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
