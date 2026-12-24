import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['open.firstory.me', 'open.firstory.fm'], tenant: ['firstory.cc'] }

const pages = urlRows([{ key: 'show', main: '{scheme}://{host}{/tail*}' }])

export const firstory = definePageUrls(pages, {
  hosts,
  lenient: { hostWww: false, tenantWww: true },
})
