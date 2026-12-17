import { isString } from 'trousse'
import type { UrlValues } from 'urlmason'
import { defineFaviconUrls, withFaviconBuildHooks } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

// Velog shows user-thumbnail.png for every user who has not uploaded an avatar. It serves the raw
// upload, which is not always square, and the `cdn-cgi` prefix is a Cloudflare crop on its host.
const favicons = faviconRows([
  {
    key: 'placeholder',
    main: 'https://velog.velcdn.com/images/user-thumbnail.png',
    aliases: [
      'https://images.velog.io/images/user-thumbnail.png',
      'https://velcdn.com/images/user-thumbnail.png',
    ],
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

// The API row writes the name inside a GraphQL string, where a quote or a backslash ends or
// escapes it.
const getQueryValues = (values: UrlValues): UrlValues => {
  if (!isString(values.username)) {
    return values
  }

  return { ...values, username: JSON.stringify(values.username).slice(1, -1) }
}

/** @deprecated Use the `velog` table of `urlatlas/icons`. */
export const velog = withFaviconBuildHooks(defineFaviconUrls('velog', favicons), {
  values: getQueryValues,
})
