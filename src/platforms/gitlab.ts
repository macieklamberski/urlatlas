import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['gitlab.com', 'www.gitlab.com'] }

// The feeds of every GitLab install. The table claims a feed only on gitlab.com: a self-hosted
// instance is known by its page markup, which a feed URL does not carry. A project path has any
// depth and ends at a `/-/` separator, not always the first: in
// `/{ns}/{project}/-/{x}/-/releases.atom` the project is `{ns}/{project}/-/{x}`.
const feeds = defineFeedUrls(
  'gitlab',
  [
    {
      key: 'branch-commits',
      main: '{root}/{project*}/-/commits/{branch}?format=atom',
      aliases: [
        // `/-/commits/{branch}.atom` serves the bytes `?format=atom` does. Under a file path GitLab
        // reads the suffix as part of the file and redirects to the tree.
        '{root}/{project*}/-/commits/{branch}.atom',
      ],
    },
    // The commits of one file or folder under a branch, another feed under the same key.
    {
      key: 'branch-commits',
      main: '{root}/{project*}/-/commits/{branch}/{path*}?format=atom',
    },
    { key: 'releases', main: '{root}/{project*}/-/releases.atom' },
    { key: 'tags', main: '{root}/{project*}/-/tags?format=atom' },
    { key: 'issues', main: '{root}/{project*}/-/issues.atom' },
    { key: 'merge-requests', main: '{root}/{project*}/-/merge_requests.atom' },
    // The signed-in user's dashboard feeds answer only with their `feed_token`, so they are
    // claimed and never built.
    { key: 'dashboard', main: '{root}/dashboard/projects.atom' },
    { key: 'dashboard-issues', main: '{root}/dashboard/issues.atom' },
    { key: 'dashboard-merge-requests', main: '{root}/dashboard/merge_requests.atom' },
    // A namespace or a project of any depth, after the rows its paths overlap.
    { key: 'activity', main: '{root}/{path*}.atom' },
  ],
  {
    hosts: { exact: hosts.exact },
  },
)

export const gitlab = {
  hosts,
  feeds,
} satisfies Platform
