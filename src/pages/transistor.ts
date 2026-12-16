import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { tenant: ['transistor.fm'] }

const pages = urlRows([{ key: 'show', main: '{scheme}://{slug}.{domain}{/tail*}' }])

export const transistor = definePageUrls(pages, { hosts })
