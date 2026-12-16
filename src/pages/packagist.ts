import { endsWithAnyOf } from 'trousse'
import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['packagist.org'] }

// The JSON API sits under the paths of the pages, as /packages/list.json.
const isPage = (value: string): boolean => {
  return !endsWithAnyOf(value, '.json')
}

export const checks = { tail: isPage }

// Every page other than a package's, a vendor's and the extensions advertises the site-wide feeds.
const pages = urlRows([
  {
    key: 'package',
    main: 'https://packagist.org/packages/{vendor}/{name}{/tail*}',
    checks: { name: isPage },
  },
  {
    key: 'vendor',
    main: 'https://packagist.org/packages/{vendor}',
    checks: { vendor: isPage },
  },
  { key: 'extensions', main: 'https://packagist.org/extensions{/tail*}' },
  { key: 'home', main: 'https://packagist.org{/tail*}' },
])

export const packagist = definePageUrls(pages, {
  checks,
  lenient: { trailingSlash: true, textCase: true },
})
