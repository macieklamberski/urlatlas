import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['r.goope.jp'], tenant: ['goope.jp'] }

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

// A free site sits under its name on r.goope.jp, and any other goope.jp host is the platform's
// own. A site on its own domain is read under its origin. A `t_{id}` segment serves the site in
// another template, and a chamber of commerce site keeps its pages under /shokokai.
const pages = pageRows([
  // Every theme prints the site's QR code from r.goope.jp unless the owner hides it.
  { key: 'qr', main: 'https://r.goope.jp/qr{/tail*}' },
  {
    key: 'members',
    main: 'https://r.goope.jp/{site}/shokokai/member{/tail*}',
    aliases: ['https://r.goope.jp/{site}/t_{templateId}/shokokai/member{/tail*}'],
  },
  {
    key: 'association',
    main: 'https://r.goope.jp/{site}/shokokai{/tail*}',
    aliases: ['https://r.goope.jp/{site}/t_{templateId}/shokokai{/tail*}'],
  },
  { key: 'site', main: 'https://r.goope.jp/{site}{/tail*}' },
  { key: 'platform', main: '{scheme}://goope.jp{/tail*}' },
  // A favicon uploaded to a site loads from cdn.goope.jp.
  { key: 'asset', main: '{scheme}://cdn.goope.jp{/tail*}' },
  { key: 'platform', main: '{scheme}://{label}.{domain}{/tail*}' },
  {
    key: 'members',
    main: '{scheme}://{host}/shokokai/member{/tail*}',
    aliases: ['{scheme}://{host}/t_{templateId}/shokokai/member{/tail*}'],
  },
  {
    key: 'association',
    main: '{scheme}://{host}/shokokai{/tail*}',
    aliases: ['{scheme}://{host}/t_{templateId}/shokokai{/tail*}'],
  },
  { key: 'site', main: '{scheme}://{host}{/tail*}' },
])

export const goopeFeeds = defineFeedUrls('goope', feeds, { hosts: { exact: hosts.exact }, checks })

export const goopePages = definePageUrls(pages, { hosts: { tenant: hosts.tenant }, checks })

export const goope = definePlatform({
  hosts,
  feeds: goopeFeeds,
  pages: goopePages,
})
