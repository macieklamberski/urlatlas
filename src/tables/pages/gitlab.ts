import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['gitlab.com', 'www.gitlab.com'] }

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

export const checks = { project: isProjectPath, path: isActivityPath }

// A namespace is no `-` separator.
const namespaceRegex = /^(?!-$).+$/

// A `format=atom` written out in an alias would refuse every other `format` on its row.
const feedFormatRegex = /^atom$/i

// The features with a feed. Any other path keeps its `.atom`, as the file `/-/raw/main/feed.atom`.
const feedFeatureRegex = /^(?:issues|merge_requests|releases|tags)$/i

// A group page and its tabs sit under /groups/, its subgroups up to the `/-/` separator, and a user
// page under /users/. A project page ends its path at the separator, and a legacy project URL puts
// the route, as `tree` or `wikis`, straight after the project path. A namespace alone is one
// segment.
const pages = urlRows([
  // GitLab's own subdomains, such as about.gitlab.com, are its marketing and docs sites.
  { key: 'platform', main: '{scheme}://{label}.{domain}{/tail*}' },
  {
    key: 'group',
    main: '{scheme}://{host}/groups{/group*}/-{/feature*}',
    aliases: ['{scheme}://{host}/groups{/group*}/-{/feature*}.atom'],
    checks: { feature: feedFeatureRegex },
  },
  { key: 'group', main: '{scheme}://{host}/groups{/group*}/-{/feature*}' },
  {
    key: 'group',
    main: '{scheme}://{host}/groups{/group*}',
    aliases: ['{scheme}://{host}/groups{/group*}.atom'],
  },
  { key: 'user', main: '{scheme}://{host}/users/{user}{/tail*}' },
  // The projects that carry a topic, above the project rows that would read the route as a project.
  {
    key: 'topic',
    main: '{scheme}://{host}/explore/projects/topics/{topic}',
    aliases: ['{scheme}://{host}/explore/projects/topics/{topic}.atom'],
  },
  {
    key: 'branch',
    main: '{scheme}://{host}{/project*}/-/commits/{branch}{/file*}',
    aliases: ['{scheme}://{host}{/project*}/-/commits/{branch}{/file*}?format={format}'],
    checks: { format: feedFormatRegex },
  },
  { key: 'branch', main: '{scheme}://{host}{/project*}/-/tree/{branch}{/file*}' },
  { key: 'branch', main: '{scheme}://{host}{/project*}/-/blob/{branch}{/file*}' },
  {
    key: 'branch',
    main: '{scheme}://{host}{/project*}/-/commits/{branch}',
    aliases: [
      '{scheme}://{host}{/project*}/-/commits/{branch}.atom',
      '{scheme}://{host}{/project*}/-/commits/{branch}?format={format}',
    ],
    checks: { format: feedFormatRegex },
  },
  { key: 'branch', main: '{scheme}://{host}{/project*}/-/tree/{branch}' },
  {
    key: 'project',
    main: '{scheme}://{host}{/project*}/-{/feature*}',
    aliases: [
      '{scheme}://{host}{/project*}/-{/feature*}.atom',
      '{scheme}://{host}{/project*}/-{/feature*}?format={format}',
    ],
    checks: { format: feedFormatRegex, feature: feedFeatureRegex },
  },
  { key: 'project', main: '{scheme}://{host}{/project*}/-{/feature*}' },
  {
    key: 'namespace',
    main: '{scheme}://{host}/{namespace}/-{/feature*}',
    checks: { namespace: namespaceRegex },
  },
  { key: 'branch', main: '{scheme}://{host}{/project*}/commits/{branch}{/file*}' },
  { key: 'branch', main: '{scheme}://{host}{/project*}/tree/{branch}{/file*}' },
  {
    key: 'branch',
    main: '{scheme}://{host}{/project*}/-/blob/{branch}{/file*}',
    aliases: ['{scheme}://{host}{/project*}/blob/{branch}{/file*}'],
  },
  {
    key: 'branch',
    main: '{scheme}://{host}{/project*}/commits/{branch}',
    aliases: ['{scheme}://{host}{/project*}/commits/{branch}.atom'],
  },
  { key: 'branch', main: '{scheme}://{host}{/project*}/tree/{branch}' },
  { key: 'project', main: '{scheme}://{host}{/project*}/commits' },
  { key: 'project', main: '{scheme}://{host}{/project*}/tree' },
  // GitLab reserves the first three routes as project names, and no public project or group is
  // named `merge_requests`. `issues`, `tags` and `pipelines` name real projects, as valot's
  // `/valot/extensions/official/tags`. See: https://docs.gitlab.com/user/reserved_names/.
  {
    key: 'project',
    main: '{scheme}://{host}{/project*}/-/raw{/page*}',
    aliases: ['{scheme}://{host}{/project*}/raw{/page*}'],
  },
  {
    key: 'project',
    main: '{scheme}://{host}{/project*}/-/blame{/page*}',
    aliases: ['{scheme}://{host}{/project*}/blame{/page*}'],
  },
  {
    key: 'project',
    main: '{scheme}://{host}{/project*}/-/wikis',
    aliases: ['{scheme}://{host}{/project*}/wikis'],
  },
  {
    key: 'project',
    main: '{scheme}://{host}{/project*}/-/wikis{/page*}',
    aliases: ['{scheme}://{host}{/project*}/wikis{/page*}'],
  },
  {
    key: 'project',
    main: '{scheme}://{host}{/project*}/-/merge_requests',
    aliases: [
      '{scheme}://{host}{/project*}/merge_requests',
      '{scheme}://{host}{/project*}/merge_requests.atom',
      '{scheme}://{host}{/project*}/merge_requests?format={format}',
    ],
    checks: { format: feedFormatRegex },
  },
  {
    key: 'project',
    main: '{scheme}://{host}{/project*}/-/merge_requests{/page*}',
    aliases: ['{scheme}://{host}{/project*}/merge_requests{/page*}'],
  },
  {
    key: 'project',
    main: '{scheme}://{host}{/project*}',
    aliases: [
      '{scheme}://{host}{/project*}.atom',
      // The feeds of a project with no separator.
      '{scheme}://{host}{/project*}/issues.atom',
      '{scheme}://{host}{/project*}/issues?format={format}',
      '{scheme}://{host}{/project*}/tags?format={format}',
    ],
  },
  {
    key: 'namespace',
    main: '{scheme}://{host}/{namespace}',
    aliases: ['{scheme}://{host}/{namespace}.atom'],
    checks: { namespace: namespaceRegex },
  },
])

export const gitlab = definePageUrls(pages, {
  hosts: { exact: hosts.exact, tenant: ['gitlab.com'] },
  checks,
  lenient: { textCase: true, trailingSlash: true },
})
