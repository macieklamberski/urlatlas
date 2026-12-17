import { isString } from 'trousse'
import type { UrlValues } from 'urlmason'
import { defineIconUrls, withIconBuildHooks } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

const icons = iconRows([
  {
    key: 'profile',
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

export const deviantart = withIconBuildHooks(defineIconUrls(icons), {
  values: getAvatarValues,
})
