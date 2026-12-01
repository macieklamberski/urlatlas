import { stripWww } from 'trousse'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex, getBrandDomainCheck } from '../utils/urls.js'

// The brands Forumotion lists on forumotion.com/languages, each under any of its domains. Other
// domains Forumotion serves forums on, such as 1fr1.net or forumpro.fr, are left to the marker.
const brands = [
  '666forum',
  'actieforum',
  'ahlamontada',
  'albanianforum',
  'azerbaijaniforum',
  'bosnianforum',
  'bulgarianforum',
  'danskforum',
  'editboard',
  'foroactivo',
  'forocatalan',
  'forum2x2',
  'forumactif',
  'forumattivo',
  'forumcroatian',
  'forumczech',
  'forumeiros',
  'forumfa',
  'forumgratuit',
  'forumgreek',
  'forumhebrew',
  'forumieren',
  'forumjap',
  'forumkorean',
  'forumlt',
  'forummo',
  'forumms',
  'forumotion',
  'forumpolish',
  'forumsc',
  'forumta',
  'forumtl',
  'forumur',
  'forumvi',
  'georgianforum',
  'hungarianforum',
  'icelandforum',
  'indonesianforum',
  'latvianforum',
  'longluntan',
  'macedonianforum',
  'norwegianforum',
  'palstani',
  'serbianforum',
  'slovakforum',
  'slovenianforum',
  'swedishforum',
  'thai-forum',
  'ukraine7',
  'yetkinforum',
]

const brandCheck = getBrandDomainCheck(brands)

// The `forum` brand is too generic to match under any domain, so it keeps its one domain. The apex
// and `www` of each run Forumotion's own site, and a board lives under one.
const ownDomains = ['forum.co.ee', brandCheck]
const hosts = { exact: ownDomains, tenant: ownDomains }

// Forumotion's own site is no board, so only the platform row reads it.
const isBoardHost = (host: string): boolean => {
  const domain = stripWww(host)

  return domain !== 'forum.co.ee' && !brandCheck(domain)
}

const checks = { host: isBoardHost }

// A forum on its own domain is known only by its marker, so its feeds are built here but not
// claimed.
const feeds = feedRows([
  // Forumotion serves each feed at `/rss` too, which only claims.
  {
    key: 'forum',
    main: '{scheme}://{host}/feed/?f={forumId}',
    format: 'rss',
    aliases: ['{scheme}://{host}/rss?f={forumId}'],
  },
  {
    key: 'forum',
    main: '{scheme}://{host}/feed/?f={forumId}&type=atom',
    format: 'atom',
    aliases: ['{scheme}://{host}/rss?f={forumId}&type=atom'],
  },
  {
    key: 'latest-topics',
    main: '{scheme}://{host}/feed/',
    format: 'rss',
    aliases: ['{scheme}://{host}/rss'],
  },
  {
    key: 'latest-topics',
    main: '{scheme}://{host}/feed/?type=atom',
    format: 'atom',
    aliases: ['{scheme}://{host}/rss?type=atom'],
  },
])

// A forum page is `/f{id}-{slug}` and a topic page `/t{id}-{slug}`, either with a `p{n}` page
// number before the slug. A breadcrumb names them under the site's root. Any other page of a tenant
// is the board's, and the apex and `www` are Forumotion's own site.
const pages = pageRows([
  {
    key: 'forum',
    main: '{scheme}://{host}/f{forumId}p{page}-{slug}{/tail*}',
    checks: { forumId: digitsRegex, page: digitsRegex },
  },
  {
    key: 'forum',
    main: '{scheme}://{host}/f{forumId}-{slug}{/tail*}',
    checks: { forumId: digitsRegex },
  },
  {
    key: 'topic',
    main: '{scheme}://{host}/t{topicId}p{page}-{slug}{/tail*}',
    checks: { topicId: digitsRegex, page: digitsRegex },
  },
  {
    key: 'topic',
    main: '{scheme}://{host}/t{topicId}-{slug}{/tail*}',
    checks: { topicId: digitsRegex },
  },
  { key: 'board', main: '{scheme}://{host}{/tail*}' },
  { key: 'platform', main: '{scheme}://{domain}{/tail*}' },
])

export const forumotionFeeds = defineFeedUrls('forumotion', feeds, {
  hosts: { tenant: hosts.tenant },
  lenient: { trailingSlash: true },
})

export const forumotionPages = definePageUrls(pages, { hosts, checks })

export const forumotion = definePlatform({
  hosts,
  // Forumotion's own site serves no board feed, so the feed table reads a board's host alone.
  feeds: forumotionFeeds,
  pages: forumotionPages,
})
