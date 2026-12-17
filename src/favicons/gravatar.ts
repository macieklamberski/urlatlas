import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

// `default=404` answers 404 for an address with no Gravatar, where the default is a generic image.
// An avatar rated above G shows only when the URL names its rating.
const favicons = faviconRows([
  {
    key: 'icon',
    main: 'https://secure.gravatar.com/avatar/{hash}?size=500&default=404{&rating}',
    aliases: [
      'https://secure.gravatar.com/avatar/{hash}{?s,size,d,default,rating}',
      'https://gravatar.com/avatar/{hash}{?s,size,d,default,rating}',
    ],
  },
])

/** @deprecated Use the `gravatar` table of `urlatlas/icons`. */
export const gravatar = defineFaviconUrls('gravatar', favicons)
