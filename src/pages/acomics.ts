import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['acomics.ru', 'www.acomics.ru'] }

const pages = urlRows([
  { key: 'comic', main: 'https://acomics.ru/~{comic}{/tail*}' },
  { key: 'user', main: 'https://acomics.ru/-{username}{/tail*}' },
])

export const acomics = definePageUrls(pages)
