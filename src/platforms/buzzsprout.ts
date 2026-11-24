import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows, playerRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex, dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['buzzsprout.com', 'www.buzzsprout.com'] }

// A podcast id is digits.
const checks = { podcastId: digitsRegex }

const feeds = feedRows([
  {
    key: 'podcast',
    main: 'https://rss.buzzsprout.com/{podcastId}.rss',
    aliases: [
      // Served spellings, which redirect to the one above. Claimed, never built.
      'https://feeds.buzzsprout.com/{podcastId}.rss',
      'https://buzzsprout.com/{podcastId}.rss',
    ],
  },
])

const pages = pageRows([{ key: 'podcast', main: 'https://www.buzzsprout.com/{podcastId}/{*}' }])

const playerChecks = { ...checks, episodeId: digitsRegex, slug: dotlessRegex }

// The player takes `?iframe=true`. The script of the WordPress shortcode names the same player
// with `.js`. A slug has no dot, so the episode's `.mp3` is no player. A refused value goes to no
// other spelling, so a `.js` spelling sits above the one without and a slug row above the bare row.
const players = playerRows([
  {
    key: 'show',
    main: 'https://www.buzzsprout.com/{podcastId}?iframe=true&tags={tags}',
    aliases: ['{scheme}://{host}/{podcastId}.js?tags={tags}'],
    keptParams: [],
  },
  {
    key: 'show',
    main: 'https://www.buzzsprout.com/{podcastId}?iframe=true',
    aliases: ['{scheme}://{host}/{podcastId}.js'],
    keptParams: [],
  },
  // The embed code writes the episode's slug, which is decorative. A build given no slug leaves it
  // out.
  {
    key: 'episode',
    main: 'https://www.buzzsprout.com/{podcastId}/{episodeId}-{slug}?iframe=true',
    aliases: [
      '{scheme}://{host}/{podcastId}/{episodeId}-{slug}.js',
      '{scheme}://{host}/{podcastId}/episodes/{episodeId}-{slug}.js',
      '{scheme}://{host}/{podcastId}/{episodeId}-{slug}',
      '{scheme}://{host}/{podcastId}/episodes/{episodeId}-{slug}',
    ],
    keptParams: [],
  },
  {
    key: 'episode',
    main: 'https://www.buzzsprout.com/{podcastId}/{episodeId}?iframe=true',
    aliases: [
      '{scheme}://{host}/{podcastId}/{episodeId}.js',
      '{scheme}://{host}/{podcastId}/episodes/{episodeId}.js',
      '{scheme}://{host}/{podcastId}/{episodeId}',
      '{scheme}://{host}/{podcastId}/episodes/{episodeId}',
    ],
    keptParams: [],
  },
])

export const buzzsprout = {
  hosts,
  feeds: defineFeedUrls('buzzsprout', feeds, { checks }),
  pages: definePageUrls(pages, { checks }),
  players: defineUrls(players, { hosts, checks: playerChecks }),
} satisfies Platform
