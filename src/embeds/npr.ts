import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The story player names a story and one of its audio files, the video player a story and one of
// its videos. The retired video template and video player page name the same pair, and so does the
// retired Flash player, `t=video` for a video and `t=audio` or none for audio. Some Flash carriers
// join its query with `;`.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://www.npr.org/embedded-video?storyId={storyId}&mediaId={mediaId}',
    aliases: [
      'https://www.npr.org/templates/event/embeddedVideo.php?storyId={storyId}&mediaId={mediaId}',
      'https://www.npr.org/player/embeddable/video/player.html?i={storyId}&m={mediaId}',
      'https://www.npr.org/v2/?i={storyId}&m={mediaId}&t=video',
      'https://www.npr.org/v2?i={storyId}&m={mediaId}&t=video',
    ],
  },
  {
    key: 'story',
    main: 'https://www.npr.org/player/embed/{storyId}/{mediaId}',
    aliases: [
      'https://www.npr.org/v2/?i={storyId}&m={mediaId}&t=audio',
      'https://www.npr.org/v2?i={storyId}&m={mediaId}&t=audio',
      'https://www.npr.org/v2/?i={storyId}&m={mediaId}',
      'https://www.npr.org/v2?i={storyId}&m={mediaId}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { semicolonSeparator: true },
}

export const npr = /* @__PURE__ */ defineTable(embeds, embedOptions)
