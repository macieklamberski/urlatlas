import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['w.atwiki.jp'] }

const pages = urlRows([{ key: 'wiki', main: '{scheme}://w.atwiki.jp/{wiki}{/tail*}' }])

export const atwiki = definePageUrls(pages)
