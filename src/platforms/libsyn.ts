import { isAnyOf } from 'trousse'
import { defineTable } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenant: ['libsyn.com'] }
// The feeds and sites hosts name a show by its id in the path and are no show's own host:
// feeds.libsyn.com/rss answers 404.
const showIdHosts = ['feeds.libsyn.com', 'sites.libsyn.com']

const isShowHost = (host: string): boolean => {
  return !isAnyOf(host, showIdHosts)
}

const isShowLabel = (slug: string, params: Record<string, string | undefined>): boolean => {
  if (!params.domain) {
    return false
  }

  return isShowHost(`${slug}.${params.domain}`)
}

const checks = { showId: digitsRegex, host: isShowHost }

const feeds = feedRows([
  {
    key: 'podcast',
    main: 'https://feeds.libsyn.com/{showId}/rss',
    aliases: ['https://feeds.libsyn.com/{showId}'],
  },
  // The show's own host, which names no show id.
  { key: 'podcast', main: '{scheme}://{host}/rss' },
  // Where feeds.libsyn.com/{showId}/rss redirects. The destination id is not in the show id.
  {
    key: 'podcast',
    main: 'https://rss.libsyn.com/shows/{showId}/destinations/{destinationId}.xml',
  },
  // The sites host's feed, which on show 45546 redirects to an empty category feed, and the feed
  // cut to its last episodes, as `last100`.
  { key: 'podcast', main: 'https://sites.libsyn.com/{showId}/rss' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'podcast', main: 'https://feeds.libsyn.com/{showId}/last{count}' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'podcast', main: '{scheme}://{host}/rss/last{count}' },
  { key: 'category', main: '{scheme}://{host}/rss/category/{category}' },
  { key: 'category', main: 'https://sites.libsyn.com/{showId}/rss/category/{category}' },
])

// The feeds and sites hosts name a show by its id in the first segment. Any other host is a show's.
const pages = pageRows([
  { key: 'feed', main: 'https://feeds.libsyn.com/{showId}{/tail*}' },
  { key: 'site', main: 'https://sites.libsyn.com/{showId}{/tail*}' },
  { key: 'podcast', main: '{scheme}://{slug}.{domain}{/tail*}', checks: { slug: isShowLabel } },
])

// `html5-player.libsyn.com` served the player before `play.libsyn.com`, and answers 500 for older
// episodes today.
const playerHosts = { exact: ['play.libsyn.com', 'html5-player.libsyn.com'] }

const embedChecks = { id: digitsRegex }

// The player spells its options as path segments in any order, as `/height/90/theme/custom/`, and
// keeps only where it starts, `time-start/{hh:mm:ss}`.
const embeds = pageRows([
  {
    key: 'episode',
    main: 'https://play.libsyn.com/embed/episode/id/{id}/time-start/{timeStart}/',
    aliases: [
      '{scheme}://{host}/embed/episode/id/{id}/time-start/{timeStart}{/after*}',
      '{scheme}://{host}/embed/episode/id/{id}{/before*}/time-start/{timeStart}',
      '{scheme}://{host}/embed/episode/id/{id}{/before*}/time-start/{timeStart}{/after*}',
    ],
  },
  {
    key: 'episode',
    main: 'https://play.libsyn.com/embed/episode/id/{id}/',
    aliases: ['{scheme}://{host}/embed/episode/id/{id}{/options*}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: playerHosts,
  checks: embedChecks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const libsyn = definePlatform({
  hosts,
  feeds: defineFeedUrls('libsyn', feeds, { hosts, checks, lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { hosts, checks }),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
})
