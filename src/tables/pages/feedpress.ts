import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['feedpress.me', 'www.feedpress.me'] }

const pages = urlRows([])

export const feedpress = definePageUrls(pages)
