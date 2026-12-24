import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex, wordOrHyphenRegex } from '../../utils/urls.js'

export const hosts = { exact: ['spreaker.com', 'www.spreaker.com'] }

// A show id is digits, and a word in its place answers 404.
export const checks = { showId: digitsRegex }

// `/show/{showId}` answers 301 to the show's page, which ends its slug with the show id.
const pages = urlRows([
  { key: 'show', main: '{scheme}://www.spreaker.com/show/{showId}{/tail*}' },
  {
    key: 'show',
    main: '{scheme}://www.spreaker.com/podcast/{slug}--{showId}{/tail*}',
    checks: { slug: wordOrHyphenRegex },
  },
])

export const spreaker = definePageUrls(pages, { checks, lenient: { textCase: true } })
