import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['purot.net'] }

const pages = urlRows([{ key: 'wiki', main: '{scheme}://{wiki}.{domain}{/tail*}' }])

export const purot = definePageUrls(pages, { hosts })
