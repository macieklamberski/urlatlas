import { isAnyOf, isRegion, isString } from 'trousse'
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

// A page's locale names the storefront when it is a country. The lookup answers 400 for a language
// such as `en` and for `uk`, since Apple names the United Kingdom's storefront `gb`.
const getStorefrontValues = (values: UrlValues): UrlValues => {
  if (!isString(values.locale) || !isRegion(values.locale)) {
    return values
  }

  if (isAnyOf(values.locale, 'uk')) {
    return { ...values, country: 'gb' }
  }

  return { ...values, country: values.locale }
}

export const applePodcasts = withIconBuildHooks(defineIconUrls(icons), {
  values: getStorefrontValues,
})
