import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'

// The first underscore of the `{player}_{embed}` segment ends the player id.
const playerIdRegex = /^[^_]+$/

const checks = { player: playerIdRegex }

// The player page plays a video or a playlist of the account's player, and answers 404 for an
// account or a player the account does not hold. A video id is digits or a `ref:` reference id. A
// URL naming both a video and a playlist plays the video, so the video row sits above. A playlist
// keeps the video it opens on, and both keep the player's language. The Flash-era federated
// player, whose hosts no longer resolve, names the account in `publisherID` and the video in
// `@videoPlayer` or the older `videoId`, and plays on the account's default player.
const embeds = urlRows([
  {
    key: 'video',
    main: 'https://players.brightcove.net/{account}/{player}_{embed}/index.html?videoId={videoId}{&language}',
  },
  {
    key: 'playlist',
    main: 'https://players.brightcove.net/{account}/{player}_{embed}/index.html?playlistId={playlistId}{&playlistVideoId,language}',
  },
  {
    key: 'video',
    main: 'https://players.brightcove.net/{account}/default_default/index.html?videoId={videoId}',
    aliases: [
      '{scheme}://c.brightcove.com/services/viewer/federated_f9?publisherID={account}&%40videoPlayer={videoId}',
      '{scheme}://c.brightcove.com/services/viewer/federated_f9?publisherID={account}&videoId={videoId}',
      '{scheme}://secure.brightcove.com/services/viewer/federated_f9?publisherID={account}&%40videoPlayer={videoId}',
      '{scheme}://secure.brightcove.com/services/viewer/federated_f9?publisherID={account}&videoId={videoId}',
    ],
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { textCase: true, ampersandEntity: true },
}

export const brightcove = /* @__PURE__ */ defineTable(embeds, embedOptions)
