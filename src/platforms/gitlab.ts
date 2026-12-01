import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['gitlab.com', 'www.gitlab.com'] }

// A project is a namespace and a project at least, so its `/-/` separator comes after two
// segments or more.
const isProjectPath = (value: string): boolean => {
  const [namespace, project] = value.split('/')

  return Boolean(project) && namespace !== '-' && project !== '-'
}

// The segments before the last are the groups a namespace or project sits in, and none is a `-`
// separator.
const isActivityPath = (value: string): boolean => {
  return !value.split('/').slice(0, -1).includes('-')
}

const checks = { project: isProjectPath, path: isActivityPath }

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

// A namespace is no `-` separator.
const namespaceRegex = /^(?!-$).+$/

// A group page and its tabs sit under /groups/, its subgroups up to the `/-/` separator, and a user
// page under /users/. A project page ends its path at the separator, and a legacy project URL puts
// `tree` or `commits` straight after the project path. A namespace alone is one segment.
const pages = pageRows([
  // GitLab's own subdomains, such as about.gitlab.com, are its marketing and docs sites.
  { key: 'platform', main: '{scheme}://{label}.{domain}{/tail*}' },
  { key: 'group', main: '{scheme}://{host}/groups{/group*}/-{/feature*}' },
  { key: 'group', main: '{scheme}://{host}/groups{/group*}' },
  { key: 'user', main: '{scheme}://{host}/users/{user}{/tail*}' },
  { key: 'branch', main: '{scheme}://{host}{/project*}/-/commits/{branch}{/file*}' },
  { key: 'branch', main: '{scheme}://{host}{/project*}/-/tree/{branch}{/file*}' },
  { key: 'branch', main: '{scheme}://{host}{/project*}/-/commits/{branch}' },
  { key: 'branch', main: '{scheme}://{host}{/project*}/-/tree/{branch}' },
  { key: 'project', main: '{scheme}://{host}{/project*}/-{/feature*}' },
  {
    key: 'namespace',
    main: '{scheme}://{host}/{namespace}/-{/feature*}',
    checks: { namespace: namespaceRegex },
  },
  { key: 'branch', main: '{scheme}://{host}{/project*}/commits/{branch}{/file*}' },
  { key: 'branch', main: '{scheme}://{host}{/project*}/tree/{branch}{/file*}' },
  { key: 'branch', main: '{scheme}://{host}{/project*}/commits/{branch}' },
  { key: 'branch', main: '{scheme}://{host}{/project*}/tree/{branch}' },
  { key: 'project', main: '{scheme}://{host}{/project*}/commits' },
  { key: 'project', main: '{scheme}://{host}{/project*}/tree' },
  {
    key: 'namespace',
    main: '{scheme}://{host}/{namespace}.atom',
    checks: { namespace: namespaceRegex },
  },
  { key: 'project', main: '{scheme}://{host}{/project*}' },
  {
    key: 'namespace',
    main: '{scheme}://{host}/{namespace}',
    checks: { namespace: namespaceRegex },
  },
])

// The users API answers a list of one user, and the groups API one group.
const favicons = faviconRows([
  {
    key: 'api',
    main: '{scheme}://{host}/api/v4/users?username={namespace}',
    isBuildOnly: true,
    variant: 'user',
    pointers: ['/0/avatar_url'],
  },
  {
    key: 'api',
    main: '{scheme}://{host}/api/v4/groups/{namespace}',
    isBuildOnly: true,
    variant: 'group',
    pointers: ['/avatar_url'],
  },
])

export const gitlabFeeds = defineFeedUrls('gitlab', feeds, { hosts, checks })

export const gitlabPages = definePageUrls(pages, {
  hosts: { exact: hosts.exact, tenant: ['gitlab.com'] },
  checks,
})

export const gitlabFavicons = defineFaviconUrls('gitlab', favicons, { hosts })

export const gitlab = definePlatform({
  hosts,
  feeds: gitlabFeeds,
  pages: gitlabPages,
  favicons: gitlabFavicons,
})
