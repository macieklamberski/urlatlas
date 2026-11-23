import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { getBrandDomainRegex } from '../utils/urls.js'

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

// The `forum` brand is too generic to match under any domain, so it keeps its one domain.
const hosts = { tenants: ['forum.co.ee', ...brands.map(getBrandDomainRegex)] }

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

const pages = pageRows([])

export const forumotion = {
  hosts,
  feeds: defineFeedUrls('forumotion', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
