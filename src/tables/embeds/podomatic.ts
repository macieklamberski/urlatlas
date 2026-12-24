import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { alphanumericOrHyphenRegex, digitsRegex } from '../../utils/urls.js'

// A podcast and an episode are named by numeric ids. `episode_id=latest` plays the podcast alone.
// A podcast's page is keyed on its subdomain, a host label the player URL never carries.
const checks = {
  id: digitsRegex,
  podcastId: digitsRegex,
  episodeId: digitsRegex,
  subdomain: alphanumericOrHyphenRegex,
}

// The html5 player names an episode or a podcast in its path. The player Podomatic's snippet
// writes today names the podcast in its path and one episode of it in `episode_id`. The html5
// player plays any episode by its id. `/episodes/{id}` answers 308 onto the episode's page, which
// is keyed on its publish time. A podcast's page, `/podcasts/{subdomain}`, takes the subdomain
// from the caller, which reads it from the player's markup.
const embeds = embedRows([
  {
    key: 'episode',
    main: 'https://podomatic.com/embed/html5/episode/{id}',
    page: { main: 'https://www.podomatic.com/episodes/{id}' },
  },
  {
    key: 'podcast',
    main: 'https://podomatic.com/embed/html5/podcast/{id}',
    page: { main: 'https://www.podomatic.com/podcasts/{subdomain}' },
  },
  {
    key: 'episode',
    main: 'https://podomatic.com/embed/v2/podcast/{podcastId}?episode_id={episodeId}',
    page: { main: 'https://www.podomatic.com/episodes/{episodeId}' },
  },
  {
    key: 'podcast',
    main: 'https://podomatic.com/embed/v2/podcast/{podcastId}',
    page: { main: 'https://www.podomatic.com/podcasts/{subdomain}' },
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const podomatic = defineEmbedUrls(embeds, embedOptions)
