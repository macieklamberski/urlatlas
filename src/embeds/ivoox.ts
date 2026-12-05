import { isLocale } from 'trousse'
import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'
import { alphanumericOrHyphenRegex, digitsRegex } from '../utils/urls.js'

// The players serve on `www.ivoox.com` and on each regional host, as `ar.ivoox.com`, where they
// sit under a language folder.
const playerHosts = { subdomain: ['ivoox.com'] }

// A player names its skin as a number, or `zp` on the current show player.
const checks = {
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
const embeds = urlRows([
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
  checks,
  isQueryKept: false,
}

export const ivoox = /* @__PURE__ */ defineTable(embeds, embedOptions)
