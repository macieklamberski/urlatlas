import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/github.js'

const feeds = feedRows([
  { key: 'activity', main: '{scheme}://github.com/{owner}.atom' },
  { key: 'releases', main: '{scheme}://github.com/{owner}/{repo}/releases.atom' },
  { key: 'commits', main: '{scheme}://github.com/{owner}/{repo}/commits.atom' },
  { key: 'tags', main: '{scheme}://github.com/{owner}/{repo}/tags.atom' },
  { key: 'wiki', main: '{scheme}://github.com/{owner}/{repo}/wiki.atom' },
  { key: 'discussions', main: '{scheme}://github.com/orgs/{org}/discussions.atom' },
  { key: 'discussions', main: '{scheme}://github.com/{owner}/{repo}/discussions.atom' },
  {
    key: 'discussion-category',
    main: '{scheme}://github.com/orgs/{org}/discussions/categories/{category}.atom',
  },
  {
    key: 'discussion-category',
    main: '{scheme}://github.com/{owner}/{repo}/discussions/categories/{category}.atom',
  },
  { key: 'branch-commits', main: '{scheme}://github.com/{owner}/{repo}/commits/{branch}.atom' },
  {
    key: 'file-history',
    main: '{scheme}://github.com/{owner}/{repo}/commits/{branch}{/path*}.atom',
  },
])

export const github = defineFeedUrls('github', feeds, { checks })
