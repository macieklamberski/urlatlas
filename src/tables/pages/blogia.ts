import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['blogia.com'] }

const pages = urlRows([{ key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' }])

export const blogia = definePageUrls(pages, { hosts })
