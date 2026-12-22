import { isString } from 'trousse'
import type { UrlValues } from 'urlmason'
import { defineIconUrls, withIconBuildHooks } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// The lookup answers a podcast's id with its cover art, served as text/javascript. It reads the US
// storefront unless told the country, and finds no podcast listed only in another storefront.
const icons = iconRows([
  {
    key: 'podcast',
    main: '{scheme}://itunes.apple.com/lookup?id={id}{&country}',
    isBuildOnly: true,
    pointers: ['/results/0/artworkUrl600'],
  },
])

// The page's locale is the storefront's country code.
const getStorefrontValues = (values: UrlValues): UrlValues => {
  if (!isString(values.locale)) {
    return values
  }

  return { ...values, country: values.locale }
}

export const applePodcasts = withIconBuildHooks(defineIconUrls(icons), {
  values: getStorefrontValues,
})
