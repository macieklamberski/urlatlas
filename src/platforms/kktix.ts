import { isLocale } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['kktix.cc'] }

const feedChecks = { locale: isLocale }
const pageChecks = feedChecks

// The page links the feed with the locale its request negotiated, zh-TW without an
// Accept-Language header, and only that spelling dedupes against the page's own link. The feed
// is also stored without the locale or with another one.
const feeds = feedRows([
  {
    key: 'events',
    main: '{scheme}://{host}/events.atom?locale=zh-TW',
    aliases: ['{scheme}://{host}/events.atom', '{scheme}://{host}/events.atom?locale={locale}'],
  },
])

const pages = pageRows([{ key: 'organizer', main: '{scheme}://{organizer}.{domain}{/tail*}' }])

export const kktix = {
  hosts,
  feeds: defineFeedUrls('kktix', feeds, { hosts, checks: feedChecks }),
  pages: definePageUrls(pages, { hosts, checks: pageChecks }),
} satisfies Platform
