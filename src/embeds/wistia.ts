import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

// Every account's own host serves the players under the routes of `fast.wistia.net`, and Wistia's
// own hosts, as `fast` and `app`, are such labels.
const playerHosts = { exact: ['fast.wistia.net'], tenant: ['wistia.com'] }

// A media's JSON sits beside its player as `{id}.json`, and no hashed id holds a dot.
const checks = { mediaId: dotlessRegex, channelId: dotlessRegex, playlistId: dotlessRegex }

// Wistia's oEmbed writes the media player on `fast.wistia.net`. Each kind has a player route of its
// own: the media route answers 200 with an error body for a channel's id. The media route of the
// loader script names the same media, and so does the account's media page, the channel page the
// same channel. `time` sets where the media starts.
const embeds = pageRows([
  {
    key: 'media',
    main: 'https://fast.wistia.net/embed/iframe/{mediaId}{?time}',
    aliases: [
      '{scheme}://{host}/embed/iframe/{mediaId}{?time}',
      '{scheme}://{host}/embed/medias/{mediaId}{?time}',
      '{scheme}://{host}/embed/medias/{mediaId}.jsonp',
      '{scheme}://{host}/medias/{mediaId}',
    ],
  },
  {
    key: 'channel',
    main: 'https://fast.wistia.net/embed/channel/{channelId}',
    aliases: [
      '{scheme}://{host}/embed/channel/{channelId}',
      '{scheme}://{host}/channels/{channelId}',
    ],
  },
  {
    key: 'playlist',
    main: 'https://fast.wistia.net/embed/playlists/{playlistId}',
    aliases: ['{scheme}://{host}/embed/playlists/{playlistId}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: playerHosts,
  checks,
  isQueryKept: false,
  lenient: { textCase: true },
}

export const wistia = /* @__PURE__ */ defineTable(embeds, embedOptions)
