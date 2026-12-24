import { isString } from 'trousse'
import type { UrlValues } from 'urlmason'
import { defineFaviconUrls, withFaviconBuildHooks } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

const favicons = faviconRows([
  {
    key: 'icon',
    main: '{scheme}://a.deviantart.net/avatars-big/{first}/{second}/{username}.jpg',
    aliases: [
      '{scheme}://a.deviantart.net/avatars-big/{first}/{second}/{username}.gif',
      '{scheme}://a.deviantart.net/avatars-big/{first}/{second}/{username}.png',
    ],
  },
])

// The avatar host files a name under its first and second letter, and answers 404 to a capital,
// as /avatars-big/Y/u/Yuumei.jpg.
const getAvatarValues = (values: UrlValues): UrlValues => {
  if (!isString(values.username)) {
    return values
  }

  const username = values.username.toLowerCase()

  return { ...values, username, first: username[0], second: username[1] }
}

/** @deprecated Use `deviantart` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const deviantart = withFaviconBuildHooks(defineFaviconUrls('deviantart', favicons), {
  values: getAvatarValues,
})
