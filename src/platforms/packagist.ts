import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['packagist.org'] }

const feeds = [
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
] as const

const pages = [] as const

export const packagist = {
  hosts,
  feeds: defineFeedUrls('packagist', feeds),
  pages: defineUrls(pages),
} satisfies Platform
