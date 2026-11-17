import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const hosts = { exact: ['github.com', 'www.github.com'] }

// The private feed of a signed-in user answers only with its `token`, so it is claimed and never
// built. Its tokenless spelling goes before the activity row, which would read it as the owner
// `{owner}.private`.
const feeds = definePlatformFeeds([
  { key: 'github:private-activity', main: 'https://github.com/{owner}.private.atom?token={token}' },
  { key: 'github:private-activity', main: 'https://github.com/{owner}.private.atom' },
  { key: 'github:activity', main: 'https://github.com/{owner}.atom' },
  { key: 'github:releases', main: 'https://github.com/{owner}/{repo}/releases.atom' },
  { key: 'github:commits', main: 'https://github.com/{owner}/{repo}/commits.atom' },
  { key: 'github:tags', main: 'https://github.com/{owner}/{repo}/tags.atom' },
  { key: 'github:wiki', main: 'https://github.com/{owner}/{repo}/wiki.atom' },
  { key: 'github:discussions', main: 'https://github.com/{owner}/{repo}/discussions.atom' },
  { key: 'github:discussions', main: 'https://github.com/orgs/{org}/discussions.atom' },
  {
    key: 'github:discussion-category',
    main: 'https://github.com/{owner}/{repo}/discussions/categories/{category}.atom',
  },
  {
    key: 'github:discussion-category',
    main: 'https://github.com/orgs/{org}/discussions/categories/{category}.atom',
  },
  { key: 'github:branch-commits', main: 'https://github.com/{owner}/{repo}/commits/{branch}.atom' },
  {
    key: 'github:file-history',
    main: 'https://github.com/{owner}/{repo}/commits/{branch}/{path*}.atom',
  },
])

export const github = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
