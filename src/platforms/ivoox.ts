import { isLocale } from 'trousse'
import { defineTable } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { alphanumericOrHyphenRegex, digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['ivoox.com', 'www.ivoox.com'] }

const checks = { locale: isLocale }

const feeds = feedRows([
  {
    key: 'podcast',
    main: 'https://feeds.ivoox.com/feed_fg_f{podcastId}_filtro_1.xml',
    aliases: [
      // Served spellings with the same items, under any slug. Claimed, never built.
      'https://feeds.ivoox.com/{slug}_fg_f{podcastId}_filtro_1.xml',
      'https://www.ivoox.com/{slug}_fg_f{podcastId}_filtro_1.xml',
      'https://www.ivoox.com/{locale}/{slug}_fg_f{podcastId}_filtro_1.xml',
    ],
  },
  // A group of shows, and a listener's playlist, under ids only their own pages give. The same feed
  // answers under a locale, as `/en/`, with the same entries.
  {
    key: 'group',
    main: 'https://www.ivoox.com/feed_fl_{groupId}_{page}.xml',
    aliases: ['https://www.ivoox.com/{locale}/feed_fl_{groupId}_{page}.xml'],
  },
  {
    key: 'playlist',
    main: 'https://www.ivoox.com/itunes-feed_fp_{playlistId}-_{date}_{page}.xml',
    aliases: ['https://www.ivoox.com/{locale}/itunes-feed_fp_{playlistId}-_{date}_{page}.xml'],
  },
])

// A show's page ends in `_sq_f{podcastId}_{page}.html` and an episode's in
// `_rf_{episodeId}_{page}.html`, under any slug.
const pages = pageRows([
  {
    key: 'podcast',
    main: 'https://www.ivoox.com/{slug}_sq_f{podcastId}_{page}.html',
    aliases: ['https://www.ivoox.com/{locale}/{slug}_sq_f{podcastId}_{page}.html'],
    checks: { podcastId: digitsRegex, page: digitsRegex },
  },
  {
    key: 'episode',
    main: 'https://www.ivoox.com/{slug}_rf_{episodeId}_{page}.html',
    aliases: ['https://www.ivoox.com/{locale}/{slug}_rf_{episodeId}_{page}.html'],
    checks: { episodeId: digitsRegex, page: digitsRegex },
  },
])

// The players serve on `www.ivoox.com` and on each regional host, as `ar.ivoox.com`, where they
// sit under a language folder.
const playerHosts = { subdomain: ['ivoox.com'] }

// A player names its skin as a number, or `zp` on the current show player.
const embedChecks = {
  language: isLocale,
  episodeId: digitsRegex,
  podcastId: digitsRegex,
  skin: alphanumericOrHyphenRegex,
  page: digitsRegex,
}

// `player_ej_` is the current episode player and `player_ek_` the mini one, with or without a
// skin. The show player, `player_es_podcast_`, names the podcast and the episode its playlist
// opens on. The three legacy generations, `playerivoox_ee_`, `_ep_` and `_em_`, answer iVoox's
// not-found page today, and old posts still carry them, once as `playeriVoox`: the current
// player plays each legacy id.
const embeds = pageRows([
  {
    key: 'episode',
    main: 'https://www.ivoox.com/player_ej_{episodeId}_6_{page}.html',
    aliases: [
      '{scheme}://{host}/player_ej_{episodeId}_{skin}_{page}.html',
      '{scheme}://{host}/player_ej_{episodeId}_{page}.html',
      '{scheme}://{host}/player_ek_{episodeId}_{skin}_{page}.html',
      '{scheme}://{host}/player_ek_{episodeId}_{page}.html',
      '{scheme}://{host}/{language}/player_ej_{episodeId}_{skin}_{page}.html',
      '{scheme}://{host}/{language}/player_ej_{episodeId}_{page}.html',
      '{scheme}://{host}/{language}/player_ek_{episodeId}_{skin}_{page}.html',
      '{scheme}://{host}/{language}/player_ek_{episodeId}_{page}.html',
      '{scheme}://{host}/playerivoox_ee_{episodeId}_{page}.html',
      '{scheme}://{host}/playerivoox_ep_{episodeId}_{page}.html',
      '{scheme}://{host}/playerivoox_em_{episodeId}_{page}.html',
      '{scheme}://{host}/playeriVoox_em_{episodeId}_{page}.html',
    ],
  },
  {
    key: 'podcast',
    main: 'https://www.ivoox.com/player_es_podcast_{podcastId}_zp_{page}.html',
    aliases: [
      '{scheme}://{host}/player_es_podcast_{podcastId}_{skin}_{page}.html',
      '{scheme}://{host}/player_es_podcast_{podcastId}_{page}.html',
      '{scheme}://{host}/{language}/player_es_podcast_{podcastId}_{skin}_{page}.html',
      '{scheme}://{host}/{language}/player_es_podcast_{podcastId}_{page}.html',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: playerHosts,
  checks: embedChecks,
  isQueryKept: false,
}

export const ivoox = definePlatform({
  hosts,
  feeds: defineFeedUrls('ivoox', feeds, { checks }),
  pages: definePageUrls(pages, { checks, lenient: { textCase: true } }),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
})
