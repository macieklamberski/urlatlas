import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The player serves on each country host, as `.by` and `.com`, and `music.yandex.ua` no
// longer resolves: a retired host reads as the player it named, and the main URL writes the one
// that plays.
const embedHosts = { exact: [/^music\.yandex\.[a-z]+$/] }

// The player answers the same shell for any route and reads it in the browser: a track in its
// album, a track, an album, or a user's playlist. The old share dialog wrote the route in the
// fragment, with color and layout segments behind it, and the player still reads it there. The
// retired Flash player named a track in its path, and the page of an item names the same item.
const embeds = embedRows([
  {
    key: 'track',
    main: 'https://music.yandex.ru/iframe/album/{album}/track/{track}',
    aliases: [
      '{scheme}://{host}/iframe/album/{album}/track/{track}',
      '{scheme}://{host}/iframe/track/{track}/{album}',
      '{scheme}://{host}/iframe/track/{track}:{album}',
      '{scheme}://{host}/iframe/#album/{album}/track/{track}',
      '{scheme}://{host}/iframe/#track/{track}/{album}/{+layout}',
      '{scheme}://{host}/iframe/#track/{track}/{album}/',
      '{scheme}://{host}/iframe/#track/{track}/{album}',
      '{scheme}://{host}/iframe/#track/{track}:{album}',
      '{scheme}://{host}/album/{album}/track/{track}',
    ],
    page: 'https://music.yandex.ru/album/{album}/track/{track}',
  },
  {
    key: 'track',
    main: 'https://music.yandex.ru/iframe/track/{track}',
    aliases: [
      '{scheme}://{host}/iframe/track/{track}',
      '{scheme}://{host}/iframe/#track/{track}',
      '{scheme}://{host}/embed/{track}/track.swf',
      '{scheme}://{host}/track/{track}',
    ],
    page: 'https://music.yandex.ru/track/{track}',
  },
  {
    key: 'album',
    main: 'https://music.yandex.ru/iframe/album/{album}',
    aliases: [
      '{scheme}://{host}/iframe/album/{album}',
      '{scheme}://{host}/iframe/#album/{album}/{+layout}',
      '{scheme}://{host}/iframe/#album/{album}/',
      '{scheme}://{host}/iframe/#album/{album}',
      '{scheme}://{host}/album/{album}',
    ],
    page: 'https://music.yandex.ru/album/{album}',
  },
  {
    key: 'playlist',
    main: 'https://music.yandex.ru/iframe/playlist/{owner}/{playlist}',
    aliases: [
      '{scheme}://{host}/iframe/playlist/{owner}/{playlist}',
      '{scheme}://{host}/iframe/#playlist/{owner}/{playlist}/{+layout}',
      '{scheme}://{host}/iframe/#playlist/{owner}/{playlist}/',
      '{scheme}://{host}/iframe/#playlist/{owner}/{playlist}',
      '{scheme}://{host}/users/{owner}/playlists/{playlist}',
    ],
    page: 'https://music.yandex.ru/users/{owner}/playlists/{playlist}',
  },
])

// An embed keeps no parameter and no fragment its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const yandexMusic = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
