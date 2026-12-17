import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// The index and bundler hosts serve the same entries as rubygems.org, with links and ids on their
// own host.
const feeds = feedRows([
  { key: 'versions', main: '{scheme}://rubygems.org/gems/{gem}/versions.atom' },
  { key: 'versions', main: '{scheme}://index.rubygems.org/gems/{gem}/versions.atom' },
  { key: 'versions', main: '{scheme}://bundler.rubygems.org/gems/{gem}/versions.atom' },
  { key: 'latest-gems', main: '{scheme}://rubygems.org/gems.atom' },
  { key: 'latest-gems', main: '{scheme}://index.rubygems.org/gems.atom' },
  { key: 'latest-gems', main: '{scheme}://bundler.rubygems.org/gems.atom' },
  // The dashboard feed of a signed-in user answers only with its `api_key`, so it is claimed and
  // never built.
  { key: 'dashboard', main: '{scheme}://rubygems.org/dashboard.atom?api_key={apiKey}' },
])

export const rubygems = defineFeedUrls('rubygems', feeds)
