import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// The player names an episode by its id, as a path or as `podcast_id`, or plays a file it is given
// as `media_url`, which wins over an id beside it. A show's player follows its newest episode, and
// its playlist opens on `selectedId`. The player matches its route words in lowercase only.
// An episode's page names its show and the episode id the player takes. The blubrry.com page
// answers 301 to the podcast.show one, which answers 301 to an address with no id. Both are player
// aliases too, so a read keeps the show its page is built from.
const embeds = embedRows([
  {
    key: 'media',
    main: 'https://player.blubrry.com/?media_url={mediaUrl}',
    aliases: ['https://player.blubrry.com/?podcast_id={podcastId}&media_url={mediaUrl}'],
    carriedUrl: 'mediaUrl',
  },
  {
    key: 'episode',
    main: 'https://player.blubrry.com/id/{episodeId}/',
    aliases: [
      'https://player.blubrry.com/?podcast_id={episodeId}',
      'https://blubrry.com/{showId}/{episodeId}/',
      'https://podcast.show/{showId}/episode/{episodeId}/',
    ],
    checks: { showId: digitsRegex, episodeId: digitsRegex },
    page: {
      main: 'https://podcast.show/{showId}/episode/{episodeId}/',
      aliases: ['https://blubrry.com/{showId}/{episodeId}/'],
    },
  },
  { key: 'show', main: 'https://player.blubrry.com/{showId}/latest/' },
  { key: 'playlist', main: 'https://player.blubrry.com/{showId}/playlist/{?selectedId}' },
])

const embedOptions = {
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const blubrry = defineEmbedUrls(embeds, embedOptions)
