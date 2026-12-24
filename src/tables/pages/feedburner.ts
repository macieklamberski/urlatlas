import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = {
  exact: ['feeds.feedburner.com', 'feeds2.feedburner.com', 'feedproxy.google.com'],
}

const pages = urlRows([])

export const feedburner = definePageUrls(pages)
