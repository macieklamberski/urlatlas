import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['r.goope.jp'] }

// A template id is digits.
const checks = { templateId: digitsRegex }

// A page under a `t_{id}` template segment links the plain feeds, so the template rows only claim.
const feeds = feedRows([
  {
    key: 'member-news',
    main: 'https://r.goope.jp/{site}/shokokai/member/feed.rss',
    format: 'rdf',
    aliases: ['https://r.goope.jp/{site}/t_{templateId}/shokokai/member/feed.rss'],
  },
  {
    key: 'news',
    main: 'https://r.goope.jp/{site}/feed.rss',
    format: 'rdf',
    aliases: ['https://r.goope.jp/{site}/t_{templateId}/feed.rss'],
  },
  // A federation of chambers of commerce collects its chambers' news under /shokokai.
  {
    key: 'association-news',
    main: 'https://r.goope.jp/{site}/shokokai/feed.rss',
    format: 'rdf',
    aliases: ['https://r.goope.jp/{site}/t_{templateId}/shokokai/feed.rss'],
  },
  // A site on its own domain is known only by its markers, so its feeds are built but not
  // claimed. Claimed, these rows would read r.goope.jp/shokokai/member/feed.rss, a redirect to
  // goope.jp.
  {
    key: 'member-news',
    main: '{scheme}://{host}/shokokai/member/feed.rss',
    format: 'rdf',
    aliases: ['{scheme}://{host}/t_{templateId}/shokokai/member/feed.rss'],
    isBuildOnly: true,
  },
  {
    key: 'news',
    main: '{scheme}://{host}/feed.rss',
    format: 'rdf',
    aliases: ['{scheme}://{host}/t_{templateId}/feed.rss'],
    isBuildOnly: true,
  },
  {
    key: 'association-news',
    main: '{scheme}://{host}/shokokai/feed.rss',
    format: 'rdf',
    aliases: ['{scheme}://{host}/t_{templateId}/shokokai/feed.rss'],
    isBuildOnly: true,
  },
])

const pages = pageRows([])

export const goope = {
  hosts,
  feeds: defineFeedUrls('goope', feeds, { hosts, checks }),
  pages: definePageUrls(pages, { hosts, checks }),
} satisfies Platform
