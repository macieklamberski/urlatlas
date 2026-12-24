import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['velog.io', 'www.velog.io'] }

const pages = urlRows([
  { key: 'user', main: '{scheme}://velog.io/@{username}{/tail*}' },
  { key: 'home', main: '{scheme}://velog.io{/tail*}' },
])

export const velog = definePageUrls(pages)
