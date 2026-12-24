import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['listed.to', 'www.listed.to'] }

const pages = urlRows([{ key: 'blog', main: '{scheme}://listed.to/@{username}{/tail*}' }])

export const listed = definePageUrls(pages)
