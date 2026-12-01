import { isString } from 'trousse'
import type { UrlValues } from 'urlmason'
import { defineFaviconUrls, withFaviconBuildHooks } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['velog.io', 'www.velog.io'] }

// v2.velog.io serves the same feed at `/rss/@{username}`, which the `{username}` row reads too.
// api.velog.io serves the same bytes as v2.velog.io, so its rows only claim.
const feeds = feedRows([
  { key: 'trending', main: 'https://v2.velog.io/rss', aliases: ['https://api.velog.io/rss'] },
  {
    key: 'posts',
    main: 'https://v2.velog.io/rss/{username}',
    aliases: ['https://api.velog.io/rss/{username}'],
  },
])

const pages = pageRows([
  { key: 'user', main: 'https://velog.io/@{username}{/tail*}' },
  { key: 'home', main: 'https://velog.io{/tail*}' },
])

// Velog shows user-thumbnail.png for every user who has not uploaded an avatar. It serves the raw
// upload, which is not always square, and the `cdn-cgi` prefix is a Cloudflare crop on its host.
const favicons = faviconRows([
  {
    key: 'placeholder',
    main: 'https://velog.velcdn.com/images/user-thumbnail.png',
    aliases: ['https://images.velog.io/images/user-thumbnail.png'],
  },
  // The GraphQL query writes its braces as fixed text, and a build writes them raw.
  {
    key: 'api',
    main: 'https://v2.velog.io/graphql?query=%7Buser(username:%22{username}%22)%7Bprofile%7Bthumbnail%7D%7D%7D',
    isBuildOnly: true,
    pointers: ['/data/user/profile/thumbnail'],
  },
  {
    key: 'icon',
    main: 'https://velog.velcdn.com/cdn-cgi/image/width=256,height=256,fit=cover/images{/path*}',
    aliases: ['https://velog.velcdn.com/images{/path*}', 'https://images.velog.io/images{/path*}'],
  },
  // A profile thumbnail can also live under /profiles/, which the same crop serves.
  {
    key: 'icon',
    main: 'https://velog.velcdn.com/cdn-cgi/image/width=256,height=256,fit=cover/profiles{/path*}',
    aliases: [
      'https://velog.velcdn.com/profiles{/path*}',
      'https://images.velog.io/profiles{/path*}',
    ],
  },
])

export const velogFeeds = defineFeedUrls('velog', feeds)

export const velogPages = definePageUrls(pages)

// The API row writes the name inside a GraphQL string, where a quote or a backslash ends or
// escapes it.
const getQueryValues = (values: UrlValues): UrlValues => {
  if (!isString(values.username)) {
    return values
  }

  return { ...values, username: JSON.stringify(values.username).slice(1, -1) }
}

export const velogFavicons = withFaviconBuildHooks(defineFaviconUrls('velog', favicons), {
  values: getQueryValues,
})

export const velog = definePlatform({
  hosts,
  feeds: velogFeeds,
  pages: velogPages,
  favicons: velogFavicons,
})
