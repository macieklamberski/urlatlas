import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/packagist.js'

const feeds = feedRows([
  {
    key: 'releases',
    main: '{scheme}://packagist.org/feeds/package.{vendor}/{name}.rss',
    format: 'rss',
  },
  {
    key: 'releases',
    main: '{scheme}://packagist.org/feeds/package.{vendor}/{name}.atom',
    format: 'atom',
  },
  {
    key: 'vendor',
    main: '{scheme}://packagist.org/feeds/vendor.{vendor}.rss',
    format: 'rss',
  },
  {
    key: 'vendor',
    main: '{scheme}://packagist.org/feeds/vendor.{vendor}.atom',
    format: 'atom',
  },
  {
    key: 'new-packages',
    main: '{scheme}://packagist.org/feeds/packages.rss',
    format: 'rss',
  },
  {
    key: 'new-packages',
    main: '{scheme}://packagist.org/feeds/packages.atom',
    format: 'atom',
  },
  {
    key: 'new-releases',
    main: '{scheme}://packagist.org/feeds/releases.rss',
    format: 'rss',
  },
  {
    key: 'new-releases',
    main: '{scheme}://packagist.org/feeds/releases.atom',
    format: 'atom',
  },
  {
    key: 'new-extensions',
    main: '{scheme}://packagist.org/feeds/extensions.rss',
    format: 'rss',
  },
  {
    key: 'new-extensions',
    main: '{scheme}://packagist.org/feeds/extensions.atom',
    format: 'atom',
  },
  {
    key: 'extension-releases',
    main: '{scheme}://packagist.org/feeds/extension-releases.rss',
    format: 'rss',
  },
  {
    key: 'extension-releases',
    main: '{scheme}://packagist.org/feeds/extension-releases.atom',
    format: 'atom',
  },
])

export const packagist = defineFeedUrls('packagist', feeds, { checks })
