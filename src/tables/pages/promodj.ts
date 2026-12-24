import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['promodj.com', 'www.promodj.com'] }

const pages = urlRows([{ key: 'profile', main: '{scheme}://promodj.com/{username}{/tail*}' }])

export const promodj = definePageUrls(pages)
