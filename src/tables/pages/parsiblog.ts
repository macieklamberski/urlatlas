import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['parsiblog.com', 'parsiblog.ir'] }

const pages = urlRows([{ key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' }])

export const parsiblog = definePageUrls(pages, { hosts, lenient: { tenantWww: true } })
