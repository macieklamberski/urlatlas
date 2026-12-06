import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// The apex answers 301 onto www, and the beta host serves the same player.
const embedHosts = { exact: ['www.iheart.com', 'beta.iheart.com'] }

// An id is digits, and a slug in front of it is cut off at the hyphen before them.
const checks = { showId: digitsRegex, episodeId: digitsRegex, id: digitsRegex }

// The player is the item's page with `embed=true`. The page without it, with or without a slug in
// front of each id, names the same item. The podcast route words answer 301 from capitals, and a
// station route in capitals answers 302 to the podcast directory: it reads as the station it names.
const embeds = embedRows([
  {
    key: 'episode',
    main: 'https://www.iheart.com/podcast/{showId}/episode/{episodeId}/?embed=true',
    aliases: [
      '{scheme}://{host}/podcast/{showId}/episode/{episodeId}/',
      '{scheme}://{host}/podcast/{showSlug}-{showId}/episode/{episodeId}/',
      '{scheme}://{host}/podcast/{showId}/episode/{episodeSlug}-{episodeId}/',
      '{scheme}://{host}/podcast/{showSlug}-{showId}/episode/{episodeSlug}-{episodeId}/',
    ],
    page: 'https://www.iheart.com/podcast/{showId}/episode/{episodeId}/',
  },
  {
    key: 'podcast',
    main: 'https://www.iheart.com/podcast/{id}/?embed=true',
    aliases: ['{scheme}://{host}/podcast/{id}/', '{scheme}://{host}/podcast/{slug}-{id}/'],
    page: 'https://www.iheart.com/podcast/{id}/',
  },
  {
    key: 'live',
    main: 'https://www.iheart.com/live/{id}/?embed=true',
    aliases: ['{scheme}://{host}/live/{id}/', '{scheme}://{host}/live/{slug}-{id}/'],
    page: 'https://www.iheart.com/live/{id}/',
  },
  {
    key: 'artist',
    main: 'https://www.iheart.com/artist/{id}/?embed=true',
    aliases: ['{scheme}://{host}/artist/{id}/', '{scheme}://{host}/artist/{slug}-{id}/'],
    page: 'https://www.iheart.com/artist/{id}/',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const iheart = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
