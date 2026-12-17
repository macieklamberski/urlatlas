import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { tenant: ['captivate.fm'] }

const pages = urlRows([{ key: 'show', main: '{scheme}://{slug}.captivate.fm{/tail*}' }])

export const captivate = definePageUrls(pages, { hosts })
