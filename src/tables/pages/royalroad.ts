import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['royalroad.com', 'www.royalroad.com'] }

export const checks = { fictionId: digitsRegex }

// A chapter URL sits under its fiction, so it carries the fiction id too, and so do both
// spellings of its feed.
const pages = urlRows([
  {
    key: 'fiction',
    main: '{scheme}://www.royalroad.com/fiction/{fictionId}{/tail*}',
    aliases: [
      '{scheme}://www.royalroad.com/syndication/{fictionId}',
      '{scheme}://www.royalroad.com/fiction/syndication/{fictionId}',
    ],
  },
])

export const royalroad = definePageUrls(pages, { checks, lenient: { textCase: true } })
