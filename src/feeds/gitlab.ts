import { checks, hosts } from '../pages/gitlab.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// The feeds of every GitLab install. The table claims a feed only on gitlab.com: a self-hosted
// instance is known by its page markup, which a feed URL does not carry. A project path has any
// depth and ends at a `/-/` separator, not always the first: in
// `/{ns}/{project}/-/{x}/-/releases.atom` the project is `{ns}/{project}/-/{x}`.
const feeds = feedRows([
  {
    key: 'branch-commits',
    main: '{scheme}://{host}{/project*}/-/commits/{branch}?format=atom',
    aliases: [
      // `/-/commits/{branch}.atom` serves the bytes `?format=atom` does. Under a file path GitLab
      // reads the suffix as part of the file and redirects to the tree.
      '{scheme}://{host}{/project*}/-/commits/{branch}.atom',
    ],
  },
  // The commits of one file or folder under a branch, another feed under the same key.
  {
    key: 'branch-commits',
    main: '{scheme}://{host}{/project*}/-/commits/{branch}{/file*}?format=atom',
  },
  // A group's issues and merge requests, above the project rows that would read `groups` as a
  // namespace. Fetched on fdroid, inkscape and gitlab-org/security-products on 2026-11-28.
  { key: 'group-issues', main: '{scheme}://{host}/groups{/group*}/-/issues.atom' },
  { key: 'group-merge-requests', main: '{scheme}://{host}/groups{/group*}/-/merge_requests.atom' },
  { key: 'releases', main: '{scheme}://{host}{/project*}/-/releases.atom' },
  { key: 'tags', main: '{scheme}://{host}{/project*}/-/tags?format=atom' },
  { key: 'issues', main: '{scheme}://{host}{/project*}/-/issues.atom' },
  { key: 'merge-requests', main: '{scheme}://{host}{/project*}/-/merge_requests.atom' },
  // The signed-in user's dashboard feeds answer only with their `feed_token`, so they are
  // claimed and never built.
  { key: 'dashboard', main: '{scheme}://{host}/dashboard/projects.atom' },
  { key: 'dashboard-issues', main: '{scheme}://{host}/dashboard/issues.atom' },
  { key: 'dashboard-merge-requests', main: '{scheme}://{host}/dashboard/merge_requests.atom' },
  // A namespace or a project of any depth, after the rows its paths overlap.
  { key: 'activity', main: '{scheme}://{host}{/path*}.atom' },
])

export const gitlab = defineFeedUrls('gitlab', feeds, { hosts, checks })
