import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['postach.io'] }

const pages = urlRows([{ key: 'site', main: '{scheme}://{subdomain}.{domain}{/tail*}' }])

export const postachio = definePageUrls(pages, { hosts })
