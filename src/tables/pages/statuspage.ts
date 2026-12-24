import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['statuspage.io'] }

const pages = urlRows([])

export const statuspage = definePageUrls(pages, { hosts, lenient: { tenantWww: true } })
