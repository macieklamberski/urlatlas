import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const checks = { id: digitsRegex, episodeId: digitsRegex }

// The podcast player answers 301 from a show's or an episode's page path, on the page host or the
// player host, to `/{locale}/podcast/{id}` or `/{locale}/episode/{episodeId}` on the player host.
// A path with no locale writes `us`, where the player sends it with 301. An episode is its page's
// `i` and keeps no show. `l` sets the language of the player and the page.
const embeds = embedRows([
  {
    key: 'episode',
    main: 'https://embed.podcasts.apple.com/{locale}/episode/{episodeId}{?l}',
    aliases: [
      'https://embed.podcasts.apple.com/{locale}/podcast/{name}/id{id}?i={episodeId}{&l}',
      'https://embed.podcasts.apple.com/{locale}/podcast/id{id}?i={episodeId}{&l}',
      'https://podcasts.apple.com/{locale}/podcast/{name}/id{id}?i={episodeId}{&l}',
      'https://podcasts.apple.com/{locale}/podcast/id{id}?i={episodeId}{&l}',
    ],
    page: { main: 'https://podcasts.apple.com/{locale}/episode/{episodeId}{?l}' },
  },
  {
    key: 'episode',
    main: 'https://embed.podcasts.apple.com/us/episode/{episodeId}{?l}',
    aliases: [
      'https://embed.podcasts.apple.com/podcast/{name}/id{id}?i={episodeId}{&l}',
      'https://embed.podcasts.apple.com/podcast/id{id}?i={episodeId}{&l}',
      'https://podcasts.apple.com/podcast/{name}/id{id}?i={episodeId}{&l}',
      'https://podcasts.apple.com/podcast/id{id}?i={episodeId}{&l}',
    ],
    page: { main: 'https://podcasts.apple.com/us/episode/{episodeId}{?l}' },
  },
  {
    key: 'podcast',
    main: 'https://embed.podcasts.apple.com/{locale}/podcast/{id}{?l}',
    aliases: [
      'https://embed.podcasts.apple.com/{locale}/podcast/{name}/id{id}{?l}',
      'https://embed.podcasts.apple.com/{locale}/podcast/id{id}{?l}',
      'https://podcasts.apple.com/{locale}/podcast/{name}/id{id}{?l}',
      'https://podcasts.apple.com/{locale}/podcast/{id}{?l}',
    ],
    page: { main: 'https://podcasts.apple.com/{locale}/podcast/id{id}{?l}' },
  },
  {
    key: 'podcast',
    main: 'https://embed.podcasts.apple.com/us/podcast/{id}{?l}',
    aliases: [
      'https://embed.podcasts.apple.com/podcast/{name}/id{id}{?l}',
      'https://embed.podcasts.apple.com/podcast/id{id}{?l}',
      'https://podcasts.apple.com/podcast/{name}/id{id}{?l}',
      'https://podcasts.apple.com/podcast/id{id}{?l}',
    ],
    page: { main: 'https://podcasts.apple.com/podcast/id{id}{?l}' },
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const applePodcasts = defineEmbedUrls(embeds, embedOptions)
