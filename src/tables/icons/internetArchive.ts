import { isString } from 'trousse'
import type { UrlValues } from 'urlmason'
import { defineIconUrls, withIconBuildHooks } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// An account without a picture redirects to person2x.png, and an unknown account, or a name in
// another letter case, to person2.png. An unknown collection redirects to notfound.png.
const icons = iconRows([
  { key: 'account', main: '{scheme}://archive.org/images/person2x.png', isPlaceholder: true },
  { key: 'account', main: '{scheme}://archive.org/images/person2.png', isPlaceholder: true },
  { key: 'collection', main: '{scheme}://archive.org/images/notfound.png', isPlaceholder: true },
  { key: 'account', main: '{scheme}://archive.org/services/img/@{user}' },
  { key: 'collection', main: '{scheme}://archive.org/services/img/{collection}' },
  // The owner's feeds show the owner's image.
  { key: 'bookmarks', main: '{scheme}://archive.org/services/img/@{user}', isBuildOnly: true },
  // A collection's forum is named by the collection identifier, and shows the collection's image.
  { key: 'forum', main: '{scheme}://archive.org/services/img/{forum}', isBuildOnly: true },
])

// An account's image answers to its lowercase name only, so a name in another letter case reads
// the placeholder.
const getAccountValues = (values: UrlValues): UrlValues => {
  if (!isString(values.user)) {
    return values
  }

  return { ...values, user: values.user.toLowerCase() }
}

export const internetArchive = withIconBuildHooks(defineIconUrls(icons), {
  values: getAccountValues,
})
