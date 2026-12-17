import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['paragraph.com', 'www.paragraph.com'] }

const pages = urlRows([{ key: 'blog', main: 'https://paragraph.com/@{username}{/tail*}' }])

export const paragraph = definePageUrls(pages)
