import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['sblo.jp'] }

const pages = urlRows([{ key: 'blog', main: '{scheme}://{host}{/tail*}' }])

export const sakuraBlog = definePageUrls(pages, { hosts, lenient: { tenantWww: true } })
