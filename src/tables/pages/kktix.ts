import { isLocale } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['kktix.cc'] }

export const checks = { locale: isLocale }

const pages = urlRows([{ key: 'organizer', main: '{scheme}://{organizer}.{domain}{/tail*}' }])

export const kktix = definePageUrls(pages, { hosts, checks })
