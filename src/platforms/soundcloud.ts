import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex, wordOrHyphenRegex } from '../utils/urls.js'

const hosts = { exact: ['soundcloud.com', 'www.soundcloud.com', 'm.soundcloud.com'] }

// A user or playlist id is digits, and a word in its place answers 400 or 404.
const feedChecks = { userId: digitsRegex, playlistId: digitsRegex }
const pageChecks = feedChecks

const feeds = feedRows([
  {
    key: 'tracks',
    main: 'https://feeds.soundcloud.com/users/soundcloud:users:{userId}/sounds.rss',
    aliases: [
      // The user path without sounds.rss serves the same feed.
      'https://feeds.soundcloud.com/users/soundcloud:users:{userId}',
    ],
  },
  {
    key: 'playlist',
    main: 'https://feeds.soundcloud.com/playlists/soundcloud:sets:{playlistId}/sounds.rss',
    aliases: [
      // The same feed without sounds.rss, and with playlists in place of sets.
      'https://feeds.soundcloud.com/playlists/soundcloud:sets:{playlistId}',
      'https://feeds.soundcloud.com/playlists/soundcloud:playlists:{playlistId}/sounds.rss',
    ],
  },
])

// A permalink holds only letters, digits, underscores and hyphens, so robots.txt is no user.
const pages = pageRows([
  {
    key: 'user',
    main: '{scheme}://{host}/{username}{/tail*}',
    checks: { username: wordOrHyphenRegex },
  },
])

export const soundcloud = {
  hosts,
  feeds: defineFeedUrls('soundcloud', feeds, { checks: feedChecks }),
  pages: definePageUrls(pages, { hosts, checks: pageChecks }),
} satisfies Platform
