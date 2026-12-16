import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

export const hosts = { exact: ['audioboom.com', 'www.audioboom.com'] }

// A channel id and a playlist id are digits.
export const checks = { channelId: digitsRegex, playlistId: digitsRegex }

// A page answers at /channels/{id} and at its canonical /channels/{id}-{slug}, and a playlist the
// same way.
const pages = urlRows([
  {
    key: 'playlist',
    main: '{scheme}://{host}/playlists/{playlistId}{/tail*}',
    aliases: ['{scheme}://{host}/playlists/{playlistId}-{slug}{/tail*}'],
  },
  {
    key: 'channel',
    main: '{scheme}://{host}/channels/{channelId}{/tail*}',
    aliases: ['{scheme}://{host}/channels/{channelId}-{slug}{/tail*}'],
  },
])

export const audioboom = definePageUrls(pages, { hosts, checks, lenient: { textCase: true } })
