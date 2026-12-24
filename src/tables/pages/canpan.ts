import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['blog.canpan.info'] }

const pages = urlRows([{ key: 'blog', main: '{scheme}://blog.canpan.info/{blog}{/tail*}' }])

export const canpan = definePageUrls(pages)
