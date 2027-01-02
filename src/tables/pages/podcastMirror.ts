import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['feeds.podcastmirror.com'] }

// A mirrored podcast has no page on the service.
const pages = urlRows([])

export const podcastMirror = definePageUrls(pages, { hosts })
