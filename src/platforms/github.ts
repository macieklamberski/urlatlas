import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['github.com', 'www.github.com'] }

// A user or organization name carries no dot, so a dotted segment such as robots.txt is a file.
const ownerRegex = /^[^.]+$/

// The private feed of a signed-in user answers only with its `token`, so it is claimed and never
// built. Its tokenless spelling goes before the activity row, which would read it as the owner
// `{owner}.private`.
const feeds = defineFeedUrls(
  'github',
  [
    { key: 'private-activity', main: 'https://github.com/{owner}.private.atom?token={token}' },
    { key: 'private-activity', main: 'https://github.com/{owner}.private.atom' },
    { key: 'activity', main: 'https://github.com/{owner}.atom' },
    { key: 'releases', main: 'https://github.com/{owner}/{repo}/releases.atom' },
    { key: 'commits', main: 'https://github.com/{owner}/{repo}/commits.atom' },
    { key: 'tags', main: 'https://github.com/{owner}/{repo}/tags.atom' },
    { key: 'wiki', main: 'https://github.com/{owner}/{repo}/wiki.atom' },
    { key: 'discussions', main: 'https://github.com/{owner}/{repo}/discussions.atom' },
    { key: 'discussions', main: 'https://github.com/orgs/{org}/discussions.atom' },
    {
      key: 'discussion-category',
      main: 'https://github.com/{owner}/{repo}/discussions/categories/{category}.atom',
    },
    {
      key: 'discussion-category',
      main: 'https://github.com/orgs/{org}/discussions/categories/{category}.atom',
    },
    { key: 'branch-commits', main: 'https://github.com/{owner}/{repo}/commits/{branch}.atom' },
    {
      key: 'file-history',
      main: 'https://github.com/{owner}/{repo}/commits/{branch}/{path*}.atom',
    },
  ],
  {
    checks: { owner: ownerRegex },
  },
)

export const github = {
  hosts,
  feeds,
} satisfies Platform
