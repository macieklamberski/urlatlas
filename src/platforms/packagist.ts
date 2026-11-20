import { endsWithAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['packagist.org'] }

// The JSON API sits under the paths of the pages, as /packages/list.json.
const isPage = (value: string): boolean => {
  return !endsWithAnyOf(value, '.json')
}

const checks = { tail: isPage }

const feeds = feedRows([
  {
    key: 'releases',
    main: 'https://packagist.org/feeds/package.{vendor}/{name}.rss',
    format: 'rss',
  },
  {
    key: 'releases',
    main: 'https://packagist.org/feeds/package.{vendor}/{name}.atom',
    format: 'atom',
  },
  {
    key: 'vendor',
    main: 'https://packagist.org/feeds/vendor.{vendor}.rss',
    format: 'rss',
  },
  {
    key: 'vendor',
    main: 'https://packagist.org/feeds/vendor.{vendor}.atom',
    format: 'atom',
  },
  {
    key: 'new-packages',
    main: 'https://packagist.org/feeds/packages.rss',
    format: 'rss',
  },
  {
    key: 'new-packages',
    main: 'https://packagist.org/feeds/packages.atom',
    format: 'atom',
  },
  {
    key: 'new-releases',
    main: 'https://packagist.org/feeds/releases.rss',
    format: 'rss',
  },
  {
    key: 'new-releases',
    main: 'https://packagist.org/feeds/releases.atom',
    format: 'atom',
  },
  {
    key: 'new-extensions',
    main: 'https://packagist.org/feeds/extensions.rss',
    format: 'rss',
  },
  {
    key: 'new-extensions',
    main: 'https://packagist.org/feeds/extensions.atom',
    format: 'atom',
  },
  {
    key: 'extension-releases',
    main: 'https://packagist.org/feeds/extension-releases.rss',
    format: 'rss',
  },
  {
    key: 'extension-releases',
    main: 'https://packagist.org/feeds/extension-releases.atom',
    format: 'atom',
  },
])

// Every page other than a package's, a vendor's and the extensions advertises the site-wide feeds.
const pages = pageRows([
  {
    key: 'package',
    main: 'https://packagist.org/packages/{vendor}/{name}/{*}',
    checks: { name: isPage },
  },
  {
    key: 'vendor',
    main: 'https://packagist.org/packages/{vendor}',
    checks: { vendor: isPage },
  },
  { key: 'extensions', main: 'https://packagist.org/extensions/{*}' },
  { key: 'home', main: 'https://packagist.org/{*}' },
])

export const packagist = {
  hosts,
  feeds: defineFeedUrls('packagist', feeds, { checks }),
  pages: defineUrls(pages, { checks, isFallThrough: true }),
} satisfies Platform
