import { isAnyOf, isLocale } from 'trousse'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['estranky.cz', 'estranky.sk'] }

// Every template loads its stylesheet and `ui.js` from an asset host such as `s3b.estranky.cz`, on
// a custom domain too.
const assetHostRegex = /^s3[a-z]\.(?:estranky\.(?:cz|sk)|eoldal\.hu)$/i

// The apex and `www` run Estranky itself.
const platformHosts = ['estranky.cz', 'estranky.sk', 'www.estranky.cz', 'www.estranky.sk']

const pageHosts = { exact: [...platformHosts, assetHostRegex], tenant: hosts.tenant }

const isPlatformHost = (host: string): boolean => {
  return isAnyOf(host, platformHosts)
}

const checks = { language: isLocale }

// A site keeps the scheme it picked. A site in another language serves its feeds under the language
// segment too, as `/rss/en/slices/l/homepage/data.xml`. A section feed and the Web Slices of one
// article, section or photo folder carry its id, which no page URL names, so they are only claimed.
const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/rss/articles/data.xml',
    aliases: [
      // Any file name under `/rss/articles/` serves the posts feed.
      '{scheme}://{host}/rss/articles/photos.xml',
      '{scheme}://{host}/rss/articles/comments.xml',
    ],
  },
  { key: 'posts', main: '{scheme}://{host}/rss/{language}/articles/data.xml' },
  { key: 'photos', main: '{scheme}://{host}/rss/photos/data.xml' },
  { key: 'photos', main: '{scheme}://{host}/rss/{language}/photos/data.xml' },
  { key: 'comments', main: '{scheme}://{host}/rss/comments/data.xml' },
  { key: 'comments', main: '{scheme}://{host}/rss/{language}/comments/data.xml' },
  { key: 'homepage-slice', main: '{scheme}://{host}/rss/slices/l/homepage/data.xml' },
  {
    key: 'homepage-slice',
    main: '{scheme}://{host}/rss/{language}/slices/l/homepage/data.xml',
  },
  { key: 'photos-slice', main: '{scheme}://{host}/rss/slices/l/photos/data.xml' },
  {
    key: 'photos-slice',
    main: '{scheme}://{host}/rss/{language}/slices/l/photos/data.xml',
  },
  { key: 'section', main: '{scheme}://{host}/rss/section/{section}/data.xml' },
  {
    key: 'section',
    main: '{scheme}://{host}/rss/{language}/section/{section}/data.xml',
  },
  { key: 'article-slice', main: '{scheme}://{host}/rss/slices/a/{article}/data.xml' },
  {
    key: 'article-slice',
    main: '{scheme}://{host}/rss/{language}/slices/a/{article}/data.xml',
  },
  { key: 'section-slice', main: '{scheme}://{host}/rss/slices/s/{section}/data.xml' },
  {
    key: 'section-slice',
    main: '{scheme}://{host}/rss/{language}/slices/s/{section}/data.xml',
  },
  {
    key: 'photo-folder-slice',
    main: '{scheme}://{host}/rss/slices/d/{folder}/data.xml',
  },
  {
    key: 'photo-folder-slice',
    main: '{scheme}://{host}/rss/{language}/slices/d/{folder}/data.xml',
  },
])

const pages = pageRows([
  { key: 'asset', main: '{scheme}://{host}{/tail*}', checks: { host: assetHostRegex } },
  { key: 'site', main: '{scheme}://{site}.{domain}{/tail*}' },
  { key: 'platform', main: '{scheme}://{host}{/tail*}', checks: { host: isPlatformHost } },
  // A site on its own domain is known only by its markers, so it reads only on any host.
  { key: 'site', main: '{scheme}://{host}{/tail*}' },
])

export const estranky = definePlatform({
  hosts,
  feeds: defineFeedUrls('estranky', feeds, { hosts, checks, lenient: { tenantWww: true } }),
  pages: definePageUrls(pages, {
    hosts: pageHosts,
    checks,
  }),
})
