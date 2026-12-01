import { isLocale } from 'trousse'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['kktix.cc'] }

const checks = { locale: isLocale }

// The page links the feed with the locale its request negotiated, which changes only the feed's
// title: the entries are the same with any locale or none.
const feeds = feedRows([
  {
    key: 'events',
    main: '{scheme}://{host}/events.atom',
    aliases: ['{scheme}://{host}/events.atom?locale={locale}'],
  },
])

const pages = pageRows([{ key: 'organizer', main: '{scheme}://{organizer}.{domain}{/tail*}' }])

export const kktixFeeds = defineFeedUrls('kktix', feeds, { hosts, checks })

export const kktixPages = definePageUrls(pages, { hosts, checks })

export const kktix = definePlatform({
  hosts,
  feeds: kktixFeeds,
  pages: kktixPages,
})
