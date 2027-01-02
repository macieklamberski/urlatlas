import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['rss.podplaystudio.com'] }

const pages = urlRows([])

export const podplayStudio = definePageUrls(pages)
