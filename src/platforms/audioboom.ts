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

// A page answers at /channels/{id} and at its canonical /channels/{id}-{slug}, and a playlist the
// same way.
const pages = pageRows([
  {
    key: 'playlist',
    main: '{scheme}://{host}/playlists/{playlistId}/{*}',
    aliases: ['{scheme}://{host}/playlists/{playlistId}-{slug}/{*}'],
  },
  {
    key: 'channel',
    main: '{scheme}://{host}/channels/{channelId}/{*}',
    aliases: ['{scheme}://{host}/channels/{channelId}-{slug}/{*}'],
  },
])

export const audioboom = {
  hosts,
  feeds: defineFeedUrls('audioboom', feeds, { checks }),
  pages: definePageUrls(pages, { hosts, checks }),
} satisfies Platform
