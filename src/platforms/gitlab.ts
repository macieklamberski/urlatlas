import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['gitlab.com', 'www.gitlab.com'] }

// The first path segments that are routes of the site, which name no namespace when more
// segments follow: /groups/{group}, /users/{user} and /dashboard/{list}.
const reservedRoots = ['groups', 'users', 'dashboard']
// Legacy project URLs put the feature straight after the project path, with no `-` separator. A
// project can itself be named `tree`, so only a segment past the second is one.
const legacyFeaturePaths = ['tree', 'commits']

// A project is a namespace and a project at least, so its `/-/` separator comes after two
// segments or more.
const isProjectPath = (value: string): boolean => {
  const [namespace, project] = value.split('/')

  if (!project || namespace === '-' || project === '-') {
    return false
  }

  return !isAnyOf(namespace, reservedRoots)
}

// The segments before the last are the groups a namespace or project sits in: none is a `-`
// separator or a legacy feature path, and the first is no route of the site.
const isActivityPath = (value: string): boolean => {
  const parents = value.split('/').slice(0, -1)

  if (isAnyOf(parents[0], reservedRoots) || parents.includes('-')) {
    return false
  }

  return !parents.slice(2).some((segment) => isAnyOf(segment, legacyFeaturePaths))
}

const checks = { project: isProjectPath, path: isActivityPath }

// The feeds of every GitLab install. The table claims a feed only on gitlab.com: a self-hosted
// instance is known by its page markup, which a feed URL does not carry. A project path has any
// depth and ends at a `/-/` separator, not always the first: in
// `/{ns}/{project}/-/{x}/-/releases.atom` the project is `{ns}/{project}/-/{x}`.
const feeds = feedRows([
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
    main: '{root}/{project*}/-/commits/{branch}/{file*}?format=atom',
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
])

// A namespace is no `-` separator.
const namespaceRegex = /^(?!-$).+$/

// A group page and its tabs sit under /groups/, its subgroups up to the `/-/` separator, and a user
// page under /users/. A project page ends its path at the separator, and a legacy project URL puts
// `tree` or `commits` straight after the project path. A namespace alone is one segment.
const pages = pageRows([
  // GitLab's own subdomains, such as about.gitlab.com, are its marketing and docs sites.
  { key: 'platform', main: '{scheme}://{label}.{domain}/{*}' },
  { key: 'group', main: '{root}/groups/{group*}/-/{feature*}' },
  { key: 'group', main: '{root}/groups/{group*}' },
  { key: 'user', main: '{root}/users/{user}/{*}' },
  { key: 'branch', main: '{root}/{project*}/-/commits/{branch}/{file*}' },
  { key: 'branch', main: '{root}/{project*}/-/tree/{branch}/{file*}' },
  { key: 'branch', main: '{root}/{project*}/-/commits/{branch}' },
  { key: 'branch', main: '{root}/{project*}/-/tree/{branch}' },
  { key: 'project', main: '{root}/{project*}/-/{feature*}' },
  {
    key: 'namespace',
    main: '{root}/{namespace}/-/{feature*}',
    checks: { namespace: namespaceRegex },
  },
  { key: 'branch', main: '{root}/{project*}/commits/{branch}/{file*}' },
  { key: 'branch', main: '{root}/{project*}/tree/{branch}/{file*}' },
  { key: 'branch', main: '{root}/{project*}/commits/{branch}' },
  { key: 'branch', main: '{root}/{project*}/tree/{branch}' },
  { key: 'project', main: '{root}/{project*}/commits' },
  { key: 'project', main: '{root}/{project*}/tree' },
  { key: 'namespace', main: '{root}/{namespace}.atom', checks: { namespace: namespaceRegex } },
  { key: 'project', main: '{root}/{project*}' },
  { key: 'namespace', main: '{root}/{namespace}', checks: { namespace: namespaceRegex } },
])

export const gitlab = {
  hosts,
  feeds: defineFeedUrls('gitlab', feeds, { hosts, checks }),
  pages: definePageUrls(pages, {
    hosts: { exact: hosts.exact, tenants: ['gitlab.com'] },
    checks,
    isRootAtOrigin: true,
  }),
} satisfies Platform
