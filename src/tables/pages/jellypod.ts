import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['jellypod.com'] }

const pages = urlRows([{ key: 'show', main: '{scheme}://{host}{/tail*}' }])

export const jellypod = definePageUrls(pages, { hosts })
