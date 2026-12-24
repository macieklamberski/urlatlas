import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['teletype.in'] }

const pages = urlRows([{ key: 'blog', main: '{scheme}://teletype.in/@{username}{/tail*}' }])

export const teletype = definePageUrls(pages)
