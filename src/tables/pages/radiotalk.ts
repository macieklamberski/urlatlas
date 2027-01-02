import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['radiotalk.jp', 'www.radiotalk.jp'] }

const checks = { programId: digitsRegex }

// The hash a program's feed takes is only in the page. A word in place of a program's id, as
// `/program/popular`, is a list.
const pages = urlRows([
  { key: 'program', main: '{scheme}://radiotalk.jp/program/{programId}{/tail*}' },
  { key: 'home', main: '{scheme}://radiotalk.jp{/tail*}' },
])

export const radiotalk = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { textCase: true },
})
