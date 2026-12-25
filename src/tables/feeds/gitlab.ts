import { isAnyOf } from 'trousse'
import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/gitlab.js'

// GitLab redirects a project feed with no `/-/`, as `/{ns}/{project}/issues.atom`, to the one that
// has it. Under /groups/ the same ending names a subgroup, and behind a `/-/` a file.
const isRedirectedProjectPath = (value: string): boolean => {
  return !value.startsWith('groups/') && !value.split('/').includes('-')
}

// Route words GitLab reserves, so no project is named one.
// See: https://docs.gitlab.com/user/reserved_names/.
const reservedProjectNames = ['blame', 'blob', 'commits', 'edit', 'new', 'raw', 'tree', 'wikis']

// A path under a route of a project, as `/{ns}/{project}/raw/main/issues.atom`. A group may take a
// reserved name, so one right after the namespace counts only where the project name goes.
const isProjectRoutePath = (value: string): boolean => {
  const parents = value.split('/').slice(0, -1)

  return parents.some((segment, index) => {
    return (index > 1 || index === parents.length - 1) && isAnyOf(segment, reservedProjectNames)
  })
}

// The feeds of every GitLab install. The table claims a feed only on gitlab.com: a self-hosted
// instance is known by its page markup, which a feed URL does not carry. A project path has any
// depth and ends at a `/-/` separator, not always the first: in
// `/{ns}/{project}/-/{x}/-/releases.atom` the project is `{ns}/{project}/-/{x}`.
const feeds = feedRows([
  // The commits of one file or folder under a branch, another feed under the same key. On top,
  // since a file may sit in a folder named `commits`.
  {
    key: 'branch-commits',
    main: '{scheme}://{host}{/project*}/-/commits/{branch}{/file*}?format=atom',
    aliases: ['{scheme}://{host}{/project*}/commits/{branch}{/file*}?format=atom'],
    checks: { project: isRedirectedProjectPath },
  },
  {
    key: 'branch-commits',
    main: '{scheme}://{host}{/project*}/-/commits/{branch}?format=atom',
    aliases: [
      // `/-/commits/{branch}.atom` serves the bytes `?format=atom` does. Under a file path GitLab
      // reads the suffix as part of the file and redirects to the tree.
      '{scheme}://{host}{/project*}/-/commits/{branch}.atom',
      '{scheme}://{host}{/project*}/commits/{branch}?format=atom',
      '{scheme}://{host}{/project*}/commits/{branch}.atom',
    ],
    checks: { project: isRedirectedProjectPath },
  },
  // A group's issues and merge requests, above the project rows that would read `groups` as a
  // namespace. Fetched on fdroid, inkscape and gitlab-org/security-products on 2026-11-28.
  {
    key: 'group-issues',
    main: '{scheme}://{host}/groups{/group*}/-/issues.atom',
    aliases: ['{scheme}://{host}/groups{/group*}/-/issues?format=atom'],
  },
  {
    key: 'group-merge-requests',
    main: '{scheme}://{host}/groups{/group*}/-/merge_requests.atom',
    aliases: ['{scheme}://{host}/groups{/group*}/-/merge_requests?format=atom'],
  },
  // A file or a branch named as a feed, above the rows that would read its folders as a project.
  {
    key: 'activity',
    main: '{scheme}://{host}{/path*}.atom',
    checks: { path: isProjectRoutePath },
  },
  { key: 'releases', main: '{scheme}://{host}{/project*}/-/releases.atom' },
  {
    key: 'tags',
    main: '{scheme}://{host}{/project*}/-/tags?format=atom',
    aliases: ['{scheme}://{host}{/project*}/tags?format=atom'],
    checks: { project: isRedirectedProjectPath },
  },
  {
    key: 'issues',
    main: '{scheme}://{host}{/project*}/-/issues.atom',
    aliases: [
      '{scheme}://{host}{/project*}/-/issues?format=atom',
      '{scheme}://{host}{/project*}/issues.atom',
      '{scheme}://{host}{/project*}/issues?format=atom',
    ],
    checks: { project: isRedirectedProjectPath },
  },
  {
    key: 'merge-requests',
    main: '{scheme}://{host}{/project*}/-/merge_requests.atom',
    aliases: [
      '{scheme}://{host}{/project*}/-/merge_requests?format=atom',
      '{scheme}://{host}{/project*}/merge_requests.atom',
      '{scheme}://{host}{/project*}/merge_requests?format=atom',
    ],
    checks: { project: isRedirectedProjectPath },
  },
  // A namespace or a project of any depth, after the rows its paths overlap.
  { key: 'activity', main: '{scheme}://{host}{/path*}.atom' },
])

export const gitlab = defineFeedUrls('gitlab', feeds, {
  hosts,
  checks,
  isFallThrough: true,
})
