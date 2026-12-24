import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['www.ximalaya.com', 'ximalaya.com'] }

export const checks = { albumId: digitsRegex }

// An album page also sits under its owner's id, the legacy spelling.
const pages = urlRows([
  { key: 'album', main: '{scheme}://www.ximalaya.com/album/{albumId}{/tail*}' },
  { key: 'album', main: '{scheme}://www.ximalaya.com/{userId}/album/{albumId}{/tail*}' },
])

export const ximalaya = definePageUrls(pages, { checks, lenient: { textCase: true } })
