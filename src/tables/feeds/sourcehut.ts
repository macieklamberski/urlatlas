import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/sourcehut.js'

const feeds = feedRows([
  // A log at a full commit hash is the history up to that commit, which never changes, not the
  // log of a branch. No page links it, so `resolve` never builds it.
  { key: 'commit-history', main: '{scheme}://git.sr.ht/~{owner}/{repo}/log/{hash}/rss.xml' },
  { key: 'commits', main: '{scheme}://git.sr.ht/~{owner}/{repo}/log/{ref}/rss.xml' },
  // Below the log of a ref, since a build takes the first row its values fill.
  { key: 'commits', main: '{scheme}://git.sr.ht/~{owner}/{repo}/log/rss.xml' },
  { key: 'refs', main: '{scheme}://git.sr.ht/~{owner}/{repo}/refs/rss.xml' },
  { key: 'project', main: '{scheme}://sr.ht/~{owner}/{project}/feed.rss' },
])

export const sourcehut = defineFeedUrls('sourcehut', feeds, { checks })
