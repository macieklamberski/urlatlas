import { isLocale } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['kktix.cc'] }

const checks = { locale: isLocale }

// The page links the feed with the locale its request negotiated, zh-TW without an
// Accept-Language header, and only that spelling dedupes against the page's own link. The feed
// is also stored without the locale or with another one.
const feeds = [
  {
    key: 'events',
    main: '{scheme}://{host}/events.atom?locale=zh-TW',
    aliases: ['{scheme}://{host}/events.atom', '{scheme}://{host}/events.atom?locale={locale}'],
  },
] as const

const pages = [] as const

export const kktix = {
  hosts,
  feeds: defineFeedUrls('kktix', feeds, { hosts, checks }),
  pages: defineUrls(pages, { hosts, checks }),
} satisfies Platform
