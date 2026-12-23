import { checks } from '../pages/github.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// The private feed of a signed-in user answers only with its `token`, so it is claimed and never
// built. Its tokenless spelling goes before the activity row, which would read it as the owner
// `{owner}.private`.
const feeds = feedRows([
  { key: 'private-activity', main: '{scheme}://github.com/{owner}.private.atom?token={token}' },
  { key: 'private-activity', main: '{scheme}://github.com/{owner}.private.atom' },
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

// The paging of a feed, the filters of a commits feed and the search of a discussions feed.
const queryParamsRegex = /^(?:page|after|before|author|path(?:\[\])?|since|until|discussions_q)$/

export const github = defineFeedUrls('github', feeds, { checks, queryParams: queryParamsRegex })
