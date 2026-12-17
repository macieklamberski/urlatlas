import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['velog.io', 'www.velog.io'] }

const pages = urlRows([
  { key: 'user', main: 'https://velog.io/@{username}{/tail*}' },
  { key: 'home', main: 'https://velog.io{/tail*}' },
])

export const velog = definePageUrls(pages)
