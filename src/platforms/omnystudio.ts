import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['omny.fm', 'www.omny.fm'] }

const feeds = feedRows([
  // Before the playlist row, so the show feed never reads as a playlist named podcast.
  { key: 'show', main: 'https://omny.fm/shows/{show}/playlists/podcast.rss' },
  // Every show feed answers 302 to its playlist here, which names no show. A named playlist
  // redirects here too, and no URL tells it apart from the show's own.
  {
    key: 'show',
    main: 'https://www.omnycontent.com/d/playlist/{orgId}/{programId}/{playlistId}/podcast.rss',
  },
  { key: 'playlist', main: 'https://omny.fm/shows/{show}/playlists/{playlist}.rss' },
])

// A show's own playlist is named podcast, and its feed is the show feed.
const pages = pageRows([
  { key: 'show', main: 'https://omny.fm/shows/{show}/playlists/podcast{/tail*}' },
  { key: 'playlist', main: 'https://omny.fm/shows/{show}/playlists/{playlist}{/tail*}' },
  { key: 'show', main: 'https://omny.fm/shows/{show}{/tail*}' },
])

export const omnystudioFeeds = defineFeedUrls('omnystudio', feeds)

export const omnystudioPages = definePageUrls(pages)

export const omnystudio = definePlatform({
  hosts,
  feeds: omnystudioFeeds,
  pages: omnystudioPages,
})
