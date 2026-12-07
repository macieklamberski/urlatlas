import type { UrlTableOptions } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// Standalone domains from SE API: https://api.stackexchange.com/2.3/sites
const siteDomains = [
  'stackoverflow.com',
  'serverfault.com',
  'superuser.com',
  'askubuntu.com',
  'stackapps.com',
  'mathoverflow.net',
]

const domains = [...siteDomains, 'stackexchange.com']

// A site's meta, such as music.meta.stackexchange.com or ru.meta.stackoverflow.com, serves the
// same feeds one label deeper.
const feedDomains = [...domains, 'meta.stackexchange.com', 'meta.stackoverflow.com']

const hosts = { exact: domains, tenant: feedDomains }

// The sorts a tag feed serves. Any other sort, as `week` or `hot`, serves the active sort.
const sorts = ['newest', 'active', 'votes'] as const

// A question id and a user id are digits.
const checks = { questionId: digitsRegex, userId: digitsRegex }

const options: UrlTableOptions = { hosts: { exact: siteDomains, tenant: feedDomains } }

// The `tagnames` query serves the same items as the tag path, and the weekly and monthly hot lists
// are the site feed sorted. The rows past the user feed are claimed only: chat starred messages,
// Area 51 proposals and a network tag set. The network host, stackexchange.com, serves only the
// network-wide feed and tag sets, and a user id there is a network profile id. So it is no
// `{host}` of the table, and the last rows write it out.
const feeds = feedRows([
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'tag', main: '{scheme}://{host}/feeds/tag/{tag}?sort={sort}' },
  // Removal candidate: a feed of one setting the reader picks.
  // The `tagnames` spelling with a sort, which the bare tag row's main URL cannot hold.
  { key: 'tag', main: '{scheme}://{host}/feeds/tag?sort={sort}&tagnames={tag}' },
  {
    key: 'tag',
    main: '{scheme}://{host}/feeds/tag/{tag}',
    aliases: ['{scheme}://{host}/feeds/tag?tagnames={tag}'],
  },
  { key: 'question', main: '{scheme}://{host}/feeds/question/{questionId}' },
  { key: 'user', main: '{scheme}://{host}/feeds/user/{userId}' },
  { key: 'chat-starred', main: '{scheme}://{host}/feeds/rooms/starred/{roomId}' },
  { key: 'proposal', main: '{scheme}://{host}/feeds/proposal/{proposalId}' },
  { key: 'tagset', main: '{scheme}://{host}/feeds/tagsets/{tagsetId}/{name}' },
  { key: 'collective', main: '{scheme}://{host}/feeds/collectives/{collective}' },
  { key: 'newest', main: '{scheme}://{host}/feeds' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'newest', main: '{scheme}://{host}/feeds/week' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'newest', main: '{scheme}://{host}/feeds/month' },
  { key: 'tagset', main: '{scheme}://stackexchange.com/feeds/tagsets/{tagsetId}/{name}' },
  { key: 'newest', main: '{scheme}://stackexchange.com/feeds' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'newest', main: '{scheme}://stackexchange.com/feeds/week' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'newest', main: '{scheme}://stackexchange.com/feeds/month' },
])

// A tag page takes its sort from `sort` or `tab`. The network host serves only its home page.
const pages = urlRows([
  { key: 'tag', main: '{scheme}://{host}/questions/tagged/{tag}{/tail*}?sort={sort}' },
  { key: 'tag', main: '{scheme}://{host}/questions/tagged/{tag}{/tail*}?tab={sort}' },
  { key: 'tag', main: '{scheme}://{host}/questions/tagged/{tag}{/tail*}' },
  { key: 'question', main: '{scheme}://{host}/questions/{questionId}{/tail*}' },
  { key: 'user', main: '{scheme}://{host}/users/{userId}{/tail*}' },
  { key: 'collective', main: '{scheme}://{host}/collectives/{collective}{/tail*}' },
  { key: 'home', main: '{scheme}://{host}/' },
  { key: 'home', main: '{scheme}://stackexchange.com/' },
])

export const stackExchange = definePlatform({
  hosts,
  feeds: defineFeedUrls('stackexchange', feeds, {
    ...options,
    checks,
    lenient: { tenantWww: true, trailingSlash: true },
  }),
  pages: definePageUrls(pages, { ...options, checks, lenient: { textCase: true } }),
  values: { sort: sorts },
})
