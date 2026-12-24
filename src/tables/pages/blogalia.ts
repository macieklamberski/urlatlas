import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['blogalia.com'] }

const pages = urlRows([{ key: 'blog', main: '{scheme}://{host}{/tail*}' }])

export const blogalia = definePageUrls(pages, { hosts, isWwwTenant: true })
