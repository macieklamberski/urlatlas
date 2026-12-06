import { hosts, checks as platformChecks } from '../platforms/buzzsprout.js'
import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { digitsRegex, dotlessRegex } from '../utils/urls.js'

const checks = { ...platformChecks, episodeId: digitsRegex, slug: dotlessRegex }

// The player takes `?iframe=true`. The script of the WordPress shortcode names the same player
// with `.js`, and the show page names the show. A slug has no dot, so the episode's `.mp3` is no
// player. A refused value goes to no other spelling, so a `.js` spelling sits above the one
// without and a slug row above the bare row.
const embeds = embedRows([
  {
    key: 'show',
    main: 'https://www.buzzsprout.com/{podcastId}?iframe=true&tags={tags}',
    aliases: ['{scheme}://{host}/{podcastId}.js?tags={tags}'],
    page: 'https://www.buzzsprout.com/{podcastId}',
  },
  {
    key: 'show',
    main: 'https://www.buzzsprout.com/{podcastId}?iframe=true',
    aliases: ['{scheme}://{host}/{podcastId}.js', '{scheme}://{host}/{podcastId}'],
    page: 'https://www.buzzsprout.com/{podcastId}',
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
    page: 'https://www.buzzsprout.com/{podcastId}/episodes/{episodeId}',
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
    page: 'https://www.buzzsprout.com/{podcastId}/episodes/{episodeId}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts,
  checks,
  isQueryKept: false,
  lenient: { hostWww: true },
}

export const buzzsprout = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
