import { isLocale } from 'trousse'
import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { alphanumericOrHyphenRegex, digitsRegex } from '../../utils/urls.js'

// The players serve on `www.ivoox.com` and on each regional host, as `ar.ivoox.com`, where they
// sit under a language folder.
const embedHosts = { subdomain: ['ivoox.com'] }

// A player names its skin as a number, or `zp` on the current show player.
const checks = {
  language: isLocale,
  episodeId: digitsRegex,
  podcastId: digitsRegex,
  skin: alphanumericOrHyphenRegex,
  page: digitsRegex,
}

// `player_ej_` is the current episode player and `player_ek_` the mini one, with or without a
// skin. The show player, `player_es_podcast_`, names the podcast and a page of its episode list,
// and plays the first episode on that page. The three legacy generations, `playerivoox_ee_`,
// `_ep_` and `_em_`, answer iVoox's not-found page today, and old posts still carry them, once as
// `playeriVoox`: the current player plays each legacy id. An episode's page names the player's
// episode id, and a show's page the podcast id behind a `1` and the same page of the list. The
// server answers 404 for an unknown id and ignores the slug.
const embeds = embedRows([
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
      '{scheme}://{host}/{slug}_rf_{episodeId}_{page}.html',
      '{scheme}://{host}/{language}/{slug}_rf_{episodeId}_{page}.html',
    ],
    page: {
      main: 'https://www.ivoox.com/{slug}_rf_{episodeId}_{page}.html',
      aliases: ['{scheme}://{host}/{language}/{slug}_rf_{episodeId}_{page}.html'],
    },
  },
  {
    key: 'podcast',
    main: 'https://www.ivoox.com/player_es_podcast_{podcastId}_zp_{page}.html',
    aliases: [
      '{scheme}://{host}/player_es_podcast_{podcastId}_{skin}_{page}.html',
      '{scheme}://{host}/player_es_podcast_{podcastId}_{page}.html',
      '{scheme}://{host}/{language}/player_es_podcast_{podcastId}_{skin}_{page}.html',
      '{scheme}://{host}/{language}/player_es_podcast_{podcastId}_{page}.html',
      '{scheme}://{host}/{slug}_sq_f1{podcastId}_{page}.html',
      '{scheme}://{host}/{language}/{slug}_sq_f1{podcastId}_{page}.html',
    ],
    page: {
      main: 'https://www.ivoox.com/{slug}_sq_f1{podcastId}_{page}.html',
      aliases: ['{scheme}://{host}/{language}/{slug}_sq_f1{podcastId}_{page}.html'],
    },
  },
])

const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
}

export const ivoox = defineEmbedUrls(embeds, embedOptions)
