import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

const checks = { album: digitsRegex, track: digitsRegex, start: digitsRegex }

// The audio player reads its options as `{name}={value}/` path segments in any order, and the
// main URL writes the large player with small artwork and no tracklist. A player naming an album
// and a track plays the track off the album, and `t` the track number an album opens on. A signed
// `tracks` of one track names that track, and the retired `v=2/` path names the track first.
// The layout may come ahead of the release, as `size=large/…/track={track}/`, and the player plays
// the same release. The retired Flash player `EmbeddedPlayer.swf` and the `EmbeddedPlayer.html`
// spelling take the same segments.
const player = 'https://bandcamp.com/EmbeddedPlayer'
const layout = 'size=large/tracklist=false/artwork=small/'

// Read in the order written, so a list of signed tracks the track row refuses reads as the album.
// The video player names a track only, and answers 404 for an album.
const embeds = embedRows([
  {
    key: 'track',
    main: `${player}/album={album}/${layout}track={track}/`,
    aliases: [
      `${player}/album={album}/{+options}/track={track}/{+rest}`,
      `${player}/album={album}/{+options}/track={track}/`,
      `${player}/album={album}/track={track}/{+rest}`,
      `${player}/album={album}/track={track}/`,
      `${player}.swf/album={album}/{+options}/track={track}/{+rest}`,
      `${player}.swf/album={album}/{+options}/track={track}/`,
      `${player}.swf/album={album}/track={track}/{+rest}`,
      `${player}.swf/album={album}/track={track}/`,
      `${player}.html/album={album}/{+options}/track={track}/{+rest}`,
      `${player}.html/album={album}/{+options}/track={track}/`,
      `${player}.html/album={album}/track={track}/{+rest}`,
      `${player}.html/album={album}/track={track}/`,
      `${player}/album={album}/{+options}/tracks={track}/{+rest}`,
      `${player}/v=2/track={track}/album={album}/{+rest}`,
      `${player}/v=2/track={track}/album={album}/`,
      `${player}.swf/v=2/track={track}/album={album}/{+rest}`,
      `${player}.swf/v=2/track={track}/album={album}/`,
      `${player}.html/v=2/track={track}/album={album}/{+rest}`,
      `${player}.html/v=2/track={track}/album={album}/`,
    ],
  },
  {
    key: 'album',
    main: `${player}/album={album}/${layout}t={start}/`,
    aliases: [
      `${player}/album={album}/{+options}/t={start}/{+rest}`,
      `${player}/album={album}/{+options}/t={start}/`,
      `${player}/album={album}/t={start}/{+rest}`,
      `${player}/album={album}/t={start}/`,
      `${player}.swf/album={album}/{+options}/t={start}/{+rest}`,
      `${player}.swf/album={album}/{+options}/t={start}/`,
      `${player}.swf/album={album}/t={start}/{+rest}`,
      `${player}.swf/album={album}/t={start}/`,
      `${player}.html/album={album}/{+options}/t={start}/{+rest}`,
      `${player}.html/album={album}/{+options}/t={start}/`,
      `${player}.html/album={album}/t={start}/{+rest}`,
      `${player}.html/album={album}/t={start}/`,
    ],
  },
  {
    key: 'album',
    main: `${player}/album={album}/${layout}`,
    aliases: [
      `${player}/album={album}/{+rest}`,
      `${player}/album={album}/`,
      `${player}/?album={album}`,
      `${player}/{+options}/album={album}/{+rest}`,
      `${player}/{+options}/album={album}/`,
      `${player}.swf/album={album}/{+rest}`,
      `${player}.swf/album={album}/`,
      `${player}.swf/{+options}/album={album}/{+rest}`,
      `${player}.swf/{+options}/album={album}/`,
      `${player}.html/album={album}/{+rest}`,
      `${player}.html/album={album}/`,
      `${player}.html/{+options}/album={album}/{+rest}`,
      `${player}.html/{+options}/album={album}/`,
      'https://bandcamp.com/VideoEmbed?album={album}',
    ],
  },
  {
    key: 'track',
    main: `${player}/track={track}/${layout}`,
    aliases: [
      `${player}/track={track}/{+rest}`,
      `${player}/track={track}/`,
      `${player}/?track={track}`,
      `${player}/{+options}/track={track}/{+rest}`,
      `${player}/{+options}/track={track}/`,
      `${player}.swf/track={track}/{+rest}`,
      `${player}.swf/track={track}/`,
      `${player}.swf/{+options}/track={track}/{+rest}`,
      `${player}.swf/{+options}/track={track}/`,
      `${player}.html/track={track}/{+rest}`,
      `${player}.html/track={track}/`,
      `${player}.html/{+options}/track={track}/{+rest}`,
      `${player}.html/{+options}/track={track}/`,
    ],
  },
  { key: 'video', main: 'https://bandcamp.com/VideoEmbed?track={track}' },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  isFallThrough: true,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const bandcamp = defineEmbedUrls(embeds, embedOptions)
