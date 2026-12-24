import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['mataroa.blog'] }

const pages = urlRows([{ key: 'blog', main: '{scheme}://{host}{/tail*}' }])

export const mataroa = definePageUrls(pages, { hosts })
