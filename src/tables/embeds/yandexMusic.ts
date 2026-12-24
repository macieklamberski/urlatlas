import { startsWithAnyOf } from 'trousse'
import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex, getBrandDomainCheck } from '../../utils/urls.js'

// The player and the pages serve on each country host, as `.by`, `.com`, `.kg`, `.kz` and `.uz`,
// and `music.yandex.ua` no longer resolves: a retired host reads as the player it named, and the
// main URL writes the one that plays.
const countryDomainCheck = getBrandDomainCheck('yandex')

const isPlayerHost = (host: string): boolean => {
  return startsWithAnyOf(host, 'music.') && countryDomainCheck(host.slice(host.indexOf('.') + 1))
}

const embedHosts = { exact: [isPlayerHost] }

// A track is a number, so `#track/:221094` names no track.
const checks = { track: digitsRegex }

// The player answers the same shell for any route and reads it in the browser: a track in its
// album, a track, an album, or a user's playlist. The old share dialog wrote the route in the
// fragment, with color and layout segments behind it, and the player still reads it there. The
// retired Flash player named a track in its path, and the page of an item names the same item. A
// track's or an album's author is its artist, on `/artist/{id}` on any of the hosts, and a tab of
// the artist, as `/artist/{id}/tracks`, names the same artist.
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
    page: { main: 'https://music.yandex.ru/album/{album}/track/{track}' },
    profile: { main: 'https://music.yandex.ru/artist/{artist}{/tail*}' },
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
    page: { main: 'https://music.yandex.ru/track/{track}' },
    profile: { main: 'https://music.yandex.ru/artist/{artist}{/tail*}' },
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
    page: { main: 'https://music.yandex.ru/album/{album}' },
    profile: { main: 'https://music.yandex.ru/artist/{artist}{/tail*}' },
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
    page: { main: 'https://music.yandex.ru/users/{owner}/playlists/{playlist}' },
  },
])

const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const yandexMusic = defineEmbedUrls(embeds, embedOptions)
