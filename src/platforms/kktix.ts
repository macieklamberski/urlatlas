import { isLocale } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['kktix.cc'] }

// The page links the feed with the locale its request negotiated, zh-TW without an
// Accept-Language header, and only that spelling dedupes against the page's own link. The feed
// is also stored without the locale or with another one.
const feeds = defineFeedUrls(
  'kktix',
  [
    {
      key: 'events',
      main: '{scheme}://{host}/events.atom?locale=zh-TW',
      aliases: ['{scheme}://{host}/events.atom', '{scheme}://{host}/events.atom?locale={locale}'],
    },
  ],
  {
    hosts,
    checks: { locale: isLocale },
  },
)

export const kktix = {
  hosts,
  feeds,
} satisfies Platform
