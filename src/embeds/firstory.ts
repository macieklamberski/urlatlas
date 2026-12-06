import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The player moved from open.firstory.me, which answers 301 for every path onto open.firstory.fm.
// It matches the route words in lowercase only, and the story id in any case. A carrier spells the
// route words in capitals, so the main URL writes them in lowercase. The story page names the
// same episode.
const embeds = embedRows([
  {
    key: 'story',
    main: 'https://open.firstory.fm/embed/story/{storyId}',
    aliases: [
      'https://open.firstory.me/embed/story/{storyId}',
      'https://open.firstory.me/story/{storyId}',
    ],
    page: 'https://open.firstory.fm/story/{storyId}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const firstory = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
