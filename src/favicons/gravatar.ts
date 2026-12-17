import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

// `default=404` answers 404 for an address with no Gravatar, where the default is a generic image.
// An avatar rated above G shows only when the URL names its rating.
const favicons = faviconRows([
  {
    key: 'icon',
    main: '{scheme}://secure.gravatar.com/avatar/{hash}?size=500&default=404{&rating}',
    aliases: [
      '{scheme}://secure.gravatar.com/avatar/{hash}{?s,size,d,default,rating}',
      '{scheme}://gravatar.com/avatar/{hash}{?s,size,d,default,rating}',
    ],
  },
])

/** @deprecated Use the `gravatar` table of `urlatlas/icons`. */
export const gravatar = defineFaviconUrls('gravatar', favicons)
