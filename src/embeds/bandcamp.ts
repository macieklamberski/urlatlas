import { defineEmbedUrls, withEmbedMethods } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const checks = { album: digitsRegex, track: digitsRegex, start: digitsRegex }

// The audio player reads its options as `{name}={value}/` path segments in any order, and the
// main URL writes the large player with small artwork and no tracklist. A player naming an album
// and a track plays the track off the album, and `t` the track number an album opens on. A signed
// `tracks` of one track names that track, and the retired `v=2/` path names the track first.
// The layout may come ahead of the release, as `size=large/…/track={track}/`, and the player plays
// the same release. The retired Flash player `EmbeddedPlayer.swf` takes the same segments.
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
      `${player}/album={album}/{+options}/tracks={track}/{+rest}`,
      `${player}/v=2/track={track}/album={album}/{+rest}`,
      `${player}/v=2/track={track}/album={album}/`,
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

const embedTable = defineEmbedUrls(embeds, embedOptions)

// The `options` and `rest` segments hold the player's layout, which names no part of the release.
const openTailNames = ['options', 'rest']

const readEmbedUrl: typeof embedTable.readUrl = (url, options) => {
  const read = embedTable.readUrl(url, options)

  if (!read) {
    return
  }

  for (const name of openTailNames) {
    Reflect.deleteProperty(read.values, name)

    if (read.rawValues) {
      Reflect.deleteProperty(read.rawValues, name)
    }
  }

  return read
}

export const bandcamp = withEmbedMethods(embedTable, { readUrl: readEmbedUrl })
