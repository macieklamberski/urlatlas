import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

// `www.bgm.tv` answers a redirect to the same page on the apex.
export const hosts = { exact: ['bgm.tv', 'www.bgm.tv', 'bangumi.tv', 'chii.in'] }

const pages = urlRows([
  { key: 'user', main: '{scheme}://{host}/user/{username}{/tail*}' },
  { key: 'home', main: '{scheme}://{host}{/tail*}' },
])

export const bangumi = definePageUrls(pages, { hosts, lenient: { textCase: true } })
