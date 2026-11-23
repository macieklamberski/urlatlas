import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['audioboom.com', 'www.audioboom.com'] }

// A channel id and a playlist id are digits.
const checks = { channelId: digitsRegex, playlistId: digitsRegex }

const feeds = feedRows([
  { key: 'podcast', main: 'https://audioboom.com/channels/{channelId}.rss' },
  { key: 'playlist', main: 'https://audioboom.com/playlists/{playlistId}.rss' },
])

const pages = pageRows([])

export const audioboom = {
  hosts,
  feeds: defineFeedUrls('audioboom', feeds, { checks }),
  pages: definePageUrls(pages, { checks }),
} satisfies Platform
