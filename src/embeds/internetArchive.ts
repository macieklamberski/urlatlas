import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { ampersandlessRegex, wordDotOrHyphenRegex } from '../utils/urls.js'

// An identifier is letters, digits, underscores, dots and hyphens, so a player query glued onto it
// with `&`, as `some_album&playlist=1`, ends it. A glued value ends at the next `&`.
const checks = {
  id: wordDotOrHyphenRegex,
  playlist: ampersandlessRegex,
  list_height: ampersandlessRegex,
}

// The player keeps the parameters that say what plays: `playlist` lists the item's files,
// `list_height` sizes that list, and `start` and `end` name a span of a recording.
const playerQuery = '{?playlist,list_height,start,end}'

// The XSPF player's `playlist_url` and Flowplayer's `config`, percent-encoded as the players took
// them: `http://www.archive.org/audio/xspf-maker.php?identifier={id}` and
// `{playList:[{url:'http://www.archive.org/download/{id}/{file}'}]}`.
const xspfPlayerStart =
  'https://archive.org/audio/xspf_player.swf?playlist_url=http%3A%2F%2Fwww.archive.org%2Faudio%2Fxspf-maker.php%3Fidentifier%3D'
const flowPlayerStart =
  'https://archive.org/flow/FlowPlayerLight.swf?config=%7BplayList%3A%5B%7Burl%3A%27http%3A%2F%2Fwww.archive.org%2Fdownload%2F'
const flowPlayerEnd = '%27%7D%5D%7D'

// `/embed/{id}` plays an item's first file, and a file path behind the id plays that file. An
// item's page frames the same player. `/stream/{id}`, the retired book reader, answers 301 to the
// item's page, and the book file it names is no file the player takes.
const embeds = embedRows([
  {
    key: 'item',
    main: `https://archive.org/embed/{id}{/file*}${playerQuery}`,
    aliases: [`https://archive.org/details/{id}{/file*}${playerQuery}`],
    page: 'https://archive.org/details/{id}{/file*}',
  },
  {
    key: 'item',
    main: `https://archive.org/embed/{id}${playerQuery}`,
    aliases: [
      `https://archive.org/details/{id}${playerQuery}`,
      `https://archive.org/stream/{id}${playerQuery}`,
      `https://archive.org/stream/{id}{/file*}${playerQuery}`,
      // The Flash era's embed code glued the query onto the id with `&` and no `?`. It answers 404.
      'https://archive.org/embed/{id}&playlist={playlist}&list_height={list_height}',
      'https://archive.org/embed/{id}&playlist={playlist}&list_height={list_height}&{+settings}',
      'https://archive.org/embed/{id}&playlist={playlist}',
      'https://archive.org/embed/{id}&playlist={playlist}&{+settings}',
      'https://archive.org/embed/{id}&{+settings}',
      // The Flash players named the item inside their query.
      `${xspfPlayerStart}{id}`,
      `${xspfPlayerStart}{id}%26{settings}`,
      `${flowPlayerStart}{id}%2F{flowFile}${flowPlayerEnd}`,
    ],
    page: 'https://archive.org/details/{id}',
  },
])

// An embed keeps no parameter its rows do not name. A glued query holding a slash, as
// `&poster=https://…`, reads first as a file path whose id the check refuses, and fall-through
// passes it on to the glued rows.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFallThrough: true,
  lenient: { hostWww: true, slashRun: true, textCase: true, trailingSlash: true },
}

export const internetArchive = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
