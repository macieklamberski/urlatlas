import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/nuget.js'

const feeds = feedRows([
  { key: 'package', main: '{scheme}://www.nuget.org/packages/{packageId}/atom.xml' },
])

// The server reads a package id in any letter case.
export const nuget = defineFeedUrls('nuget', feeds, {
  checks,
  lenient: { valueCase: ['packageId'] },
})
