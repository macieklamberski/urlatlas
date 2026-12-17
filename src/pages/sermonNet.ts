import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { tenant: ['sermon.net'] }

// A channel page and its postings sit at /{mediaCentre}/{channel}.
const pages = urlRows([
  { key: 'channel', main: '{scheme}://{host}/{mediaCentre}/{channel}{/tail*}' },
  { key: 'church', main: '{scheme}://{host}{/tail*}' },
])

export const sermonNet = definePageUrls(pages, { hosts })
