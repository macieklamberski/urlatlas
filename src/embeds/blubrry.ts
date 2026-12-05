import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// The player names an episode by its id, as a path or as `podcast_id`, or plays a file it is given
// as `media_url`, which wins over an id beside it. A show's player follows its newest episode, and
// its playlist opens on `selectedId`. The player matches its route words in lowercase only.
// An episode's page names its show and the episode id the player takes, and answers 301 to its
// podcast.show page.
const embeds = pageRows([
  {
    key: 'episode',
    main: 'https://player.blubrry.com/id/{episodeId}/',
    aliases: ['https://player.blubrry.com/?podcast_id={episodeId}'],
  },
  {
    key: 'episode',
    main: 'https://player.blubrry.com/id/{episodeId}/',
    aliases: ['https://blubrry.com/{showId}/{episodeId}/'],
    checks: { showId: digitsRegex, episodeId: digitsRegex },
  },
  {
    key: 'media',
    main: 'https://player.blubrry.com/?media_url={mediaUrl}',
    aliases: ['https://player.blubrry.com/?podcast_id={podcastId}&media_url={mediaUrl}'],
  },
  { key: 'show', main: 'https://player.blubrry.com/{showId}/latest/' },
  { key: 'playlist', main: 'https://player.blubrry.com/{showId}/playlist/{?selectedId}' },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const blubrry = /* @__PURE__ */ defineTable(embeds, embedOptions)
