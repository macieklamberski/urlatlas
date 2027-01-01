import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['radiotalk.jp', 'www.radiotalk.jp'] }

// The hash a program's feed takes is only in the page.
const pages = urlRows([
  { key: 'program', main: '{scheme}://radiotalk.jp/program/{programId}{/tail*}' },
  { key: 'home', main: '{scheme}://radiotalk.jp{/tail*}' },
])

export const radiotalk = definePageUrls(pages, {
  hosts,
  checks: { programId: digitsRegex },
  lenient: { textCase: true },
})
