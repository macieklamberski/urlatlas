import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['travellerspoint.com'] }

const pages = urlRows([{ key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' }])

export const travellerspoint = definePageUrls(pages, { hosts })
