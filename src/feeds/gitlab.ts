import { checks, hosts, isLegacyProjectPath } from '../pages/gitlab.js'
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
  // A project URL with no `/-/`. Its commits rows come first, since a branch may be named `tags`,
  // the one with a file on top, since a file may sit in a folder named `commits`.
  {
    key: 'branch-commits',
    main: '{scheme}://{host}{/project*}/-/commits/{branch}{/file*}?format=atom',
    aliases: ['{scheme}://{host}{/project*}/commits/{branch}{/file*}?format=atom'],
    checks: { project: isLegacyProjectPath },
  },
  {
    key: 'branch-commits',
    main: '{scheme}://{host}{/project*}/-/commits/{branch}?format=atom',
    aliases: [
      '{scheme}://{host}{/project*}/commits/{branch}?format=atom',
      '{scheme}://{host}{/project*}/commits/{branch}.atom',
    ],
    checks: { project: isLegacyProjectPath },
  },
  // A group's issues and merge requests, above the project rows that would read `groups` as a
  // namespace. Fetched on fdroid, inkscape and gitlab-org/security-products on 2026-11-28.
  { key: 'group-issues', main: '{scheme}://{host}/groups{/group*}/-/issues.atom' },
  { key: 'group-merge-requests', main: '{scheme}://{host}/groups{/group*}/-/merge_requests.atom' },
  { key: 'releases', main: '{scheme}://{host}{/project*}/-/releases.atom' },
  { key: 'tags', main: '{scheme}://{host}{/project*}/-/tags?format=atom' },
  {
    key: 'issues',
    main: '{scheme}://{host}{/project*}/-/issues.atom',
    aliases: ['{scheme}://{host}{/project*}/-/issues?format=atom'],
  },
  {
    key: 'merge-requests',
    main: '{scheme}://{host}{/project*}/-/merge_requests.atom',
    aliases: ['{scheme}://{host}{/project*}/-/merge_requests?format=atom'],
  },
  {
    key: 'tags',
    main: '{scheme}://{host}{/project*}/-/tags?format=atom',
    aliases: ['{scheme}://{host}{/project*}/tags?format=atom'],
    checks: { project: isLegacyProjectPath },
  },
  {
    key: 'issues',
    main: '{scheme}://{host}{/project*}/-/issues.atom',
    aliases: [
      '{scheme}://{host}{/project*}/issues.atom',
      '{scheme}://{host}{/project*}/issues?format=atom',
    ],
    checks: { project: isLegacyProjectPath },
  },
  {
    key: 'merge-requests',
    main: '{scheme}://{host}{/project*}/-/merge_requests.atom',
    aliases: [
      '{scheme}://{host}{/project*}/merge_requests.atom',
      '{scheme}://{host}{/project*}/merge_requests?format=atom',
    ],
    checks: { project: isLegacyProjectPath },
  },
  // A namespace or a project of any depth, after the rows its paths overlap.
  { key: 'activity', main: '{scheme}://{host}{/path*}.atom' },
])

export const gitlab = defineFeedUrls('gitlab', feeds, {
  hosts,
  checks,
  isFallThrough: true,
})
