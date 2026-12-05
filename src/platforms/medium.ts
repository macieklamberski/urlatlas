import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'
import { noLeadingAtRegex } from '../utils/urls.js'

const hosts = { exact: ['medium.com', 'www.medium.com'], tenant: ['medium.com'] }

// The `@` row comes before the publication row, which would read `@{username}` as a publication.
// A user feed names `/@{username}/feed` as its own URL and is also served at `/feed/@{username}`.
// A user subdomain serves its feeds on its own host, since medium.com/feed/{subdomain} answers 404.
const feeds = feedRows([
  {
    key: 'posts',
    main: 'https://medium.com/@{username}/feed',
    aliases: ['https://medium.com/feed/@{username}'],
  },
  { key: 'tag', main: 'https://medium.com/feed/tag/{tag}' },
  { key: 'tagged', main: 'https://medium.com/feed/{publication}/tagged/{tag}' },
  { key: 'tagged', main: '{scheme}://{host}/feed/tagged/{tag}' },
  { key: 'publication', main: 'https://medium.com/feed/{publication}' },
  { key: 'publication', main: '{scheme}://{host}/feed' },
])

// A subdomain is a user's or a publication's own host. A tagged page narrows a publication or a
// subdomain to one tag. The route words take any letter case: `/Tag/javascript` serves the tag
// page, whose canonical URL is `/tag/javascript`.
const pages = pageRows([
  { key: 'user', main: 'https://medium.com/@{username}{/tail*}' },
  { key: 'tag', main: 'https://medium.com/tag/{tag}{/tail*}' },
  // `/p/{id}` is a post's short link and `/m/` holds Medium's own routes, as `/m/signin`, so
  // neither names a publication.
  { key: 'post', main: 'https://medium.com/p/{id}{/tail*}' },
  { key: 'app', main: 'https://medium.com/m{/tail*}' },
  {
    key: 'publication',
    main: 'https://medium.com/{publication}/tagged/{tag}{/tail*}',
    checks: { publication: noLeadingAtRegex },
  },
  {
    key: 'publication',
    main: 'https://medium.com/{publication}{/tail*}',
    checks: { publication: noLeadingAtRegex },
  },
  { key: 'subdomain', main: '{scheme}://{subdomain}.{domain}/tagged/{tag}{/tail*}' },
  { key: 'subdomain', main: '{scheme}://{subdomain}.{domain}{/tail*}' },
])

// Pages link images on `miro.medium.com`, which crops to a square under
// `/v2/resize:fill:{size}:{size}/`. The older `cdn-images-1.medium.com` serves the same images and
// crops under `/fit/c/{size}/{size}/`. A publication without a logo carries Medium's 545 by 106
// wordmark.
const favicons = faviconRows([
  {
    key: 'placeholder',
    main: 'https://miro.medium.com{/path*}/1*TGH72Nnw24QL3iV9IOm4VA.png',
  },
  {
    key: 'placeholder',
    main: 'https://cdn-images-1.medium.com{/path*}/1*TGH72Nnw24QL3iV9IOm4VA.png',
  },
  // The default avatar of a user who uploaded none.
  {
    key: 'placeholder',
    main: 'https://miro.medium.com{/path*}/1*dmbNkD5D-u45r44go_cf0g.png',
  },
  {
    key: 'placeholder',
    main: 'https://cdn-images-1.medium.com{/path*}/1*dmbNkD5D-u45r44go_cf0g.png',
  },
  { key: 'icon', main: 'https://miro.medium.com/v2/resize:fill:{size}:{size}/{image}' },
  { key: 'icon', main: 'https://cdn-images-1.medium.com/fit/c/{size}/{size}/{image}' },
])

export const medium = definePlatform({
  hosts,
  feeds: defineFeedUrls('medium', feeds, { hosts: { tenant: hosts.tenant } }),
  pages: definePageUrls(pages, {
    hosts: { tenant: hosts.tenant },
    lenient: { textCase: true },
  }),
  favicons: defineFaviconUrls('medium', favicons),
})
