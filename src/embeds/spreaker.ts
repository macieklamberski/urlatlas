import { hosts } from '../pages/spreaker.js'
import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { digitsRegex, wordOrHyphenRegex } from '../utils/urls.js'

const embedHosts = { exact: [...hosts.exact, 'widget.spreaker.com'] }

// An id is digits: `episode_id=latest` names no episode.
const checks = { episodeId: digitsRegex, showId: digitsRegex, slug: wordOrHyphenRegex }

// The player is widget.spreaker.com/player, given an episode or a show, and keeps whether it goes
// on to the next episode when one ends. `/embed/player/{variant}` on the site host served the
// player of an episode or a show until it was retired and answers 404, and old posts still carry
// it. An episode's and a show's page answer 301 to their slugged page, which ends with the id.
const embeds = embedRows([
  {
    key: 'episode',
    main: 'https://widget.spreaker.com/player?episode_id={episodeId}{&playlist-continuous}',
    aliases: [
      '{scheme}://{host}/embed/player/{variant}?episode_id={episodeId}',
      '{scheme}://{host}/episode/{episodeId}',
      '{scheme}://{host}/episode/{slug}--{episodeId}',
    ],
    page: { main: 'https://www.spreaker.com/episode/{episodeId}' },
  },
  {
    key: 'show',
    main: 'https://widget.spreaker.com/player?show_id={showId}{&playlist-continuous}',
    aliases: [
      '{scheme}://{host}/embed/player/{variant}?show_id={showId}',
      '{scheme}://{host}/show/{showId}',
      '{scheme}://{host}/podcast/{slug}--{showId}',
    ],
    page: { main: 'https://www.spreaker.com/show/{showId}' },
  },
])

const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const spreaker = defineEmbedUrls(embeds, embedOptions)
