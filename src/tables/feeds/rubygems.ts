import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// The index and bundler hosts serve the same entries as rubygems.org, with links and ids on their
// own host.
const feeds = feedRows([
  { key: 'versions', main: '{scheme}://rubygems.org/gems/{gem}/versions.atom' },
  { key: 'versions', main: '{scheme}://index.rubygems.org/gems/{gem}/versions.atom' },
  { key: 'versions', main: '{scheme}://bundler.rubygems.org/gems/{gem}/versions.atom' },
  { key: 'latest-gems', main: '{scheme}://rubygems.org/gems.atom' },
  { key: 'latest-gems', main: '{scheme}://index.rubygems.org/gems.atom' },
  { key: 'latest-gems', main: '{scheme}://bundler.rubygems.org/gems.atom' },
])

export const rubygems = defineFeedUrls('rubygems', feeds)
