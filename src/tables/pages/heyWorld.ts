import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['world.hey.com'] }

const pages = urlRows([{ key: 'blog', main: '{scheme}://world.hey.com/{username}{/tail*}' }])

export const heyWorld = definePageUrls(pages)
