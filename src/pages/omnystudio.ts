import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['omny.fm', 'www.omny.fm'] }

// A show's own playlist is named podcast, and its feed is the show feed.
const pages = urlRows([
  { key: 'show', main: '{scheme}://omny.fm/shows/{show}/playlists/podcast{/tail*}' },
  { key: 'playlist', main: '{scheme}://omny.fm/shows/{show}/playlists/{playlist}{/tail*}' },
  { key: 'show', main: '{scheme}://omny.fm/shows/{show}{/tail*}' },
])

export const omnystudio = definePageUrls(pages, { lenient: { textCase: true } })
