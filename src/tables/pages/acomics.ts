import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['acomics.ru', 'www.acomics.ru'] }

const pages = urlRows([
  { key: 'comic', main: '{scheme}://acomics.ru/~{comic}{/tail*}' },
  { key: 'user', main: '{scheme}://acomics.ru/-{username}{/tail*}' },
])

export const acomics = definePageUrls(pages)
