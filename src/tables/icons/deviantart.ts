import { isString } from 'trousse'
import type { UrlValues } from 'urlmason'
import { defineIconUrls, withIconBuildHooks } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// A user without an avatar gets `default.gif`. Feeds give the 50 pixel `/avatars/` rendition of
// the 100 pixel `/avatars-big/` one.
const icons = iconRows([
  {
    key: 'profile',
    main: '{scheme}://a.deviantart.net/avatars-big/default.gif',
    aliases: ['{scheme}://a.deviantart.net/avatars/default.gif'],
    isPlaceholder: true,
  },
  {
    key: 'profile',
    main: '{scheme}://a.deviantart.net/avatars-big/{first}/{second}/{username}.jpg',
    aliases: [
      '{scheme}://a.deviantart.net/avatars-big/{first}/{second}/{username}.gif',
      '{scheme}://a.deviantart.net/avatars-big/{first}/{second}/{username}.png',
    ],
  },
  // A row of its own, so a build tries only the 100 pixel spellings.
  {
    key: 'profile',
    main: '{scheme}://a.deviantart.net/avatars-big/{first}/{second}/{username}.{extension}',
    aliases: ['{scheme}://a.deviantart.net/avatars/{first}/{second}/{username}.{extension}'],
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
