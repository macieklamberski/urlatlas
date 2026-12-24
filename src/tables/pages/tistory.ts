import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['tistory.com'] }

const pages = urlRows([{ key: 'blog', main: '{scheme}://{host}{/tail*}' }])

export const tistory = definePageUrls(pages, { hosts })
