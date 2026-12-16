import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// Planio hosts an install on a site subdomain of either domain. An install on its own domain is
// known only by its marker, so its feeds are built here but not claimed.
export const hosts = { tenant: ['plan.io', 'planio.com'] }

// An issue id, a user id and a forum id are digits.
export const checks = { issueId: digitsRegex, userId: digitsRegex, boardId: digitsRegex }

// The home link of the top menu names the install root, which can be a folder such as /redmine.
// Every page sits under it.
const pages = urlRows([
  { key: 'project-issues', main: '{scheme}://{host}{/base*}/projects/{project}/issues' },
  { key: 'project-news', main: '{scheme}://{host}{/base*}/projects/{project}/news' },
  { key: 'project-activity', main: '{scheme}://{host}{/base*}/projects/{project}/activity' },
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}/projects/{project}/boards/{boardId}{/tail*}',
  },
  { key: 'repository', main: '{scheme}://{host}{/base*}/projects/{project}/repository{/tail*}' },
  { key: 'project', main: '{scheme}://{host}{/base*}/projects/{project}{/tail*}' },
  { key: 'issue', main: '{scheme}://{host}{/base*}/issues/{issueId}{/tail*}' },
  { key: 'user', main: '{scheme}://{host}{/base*}/users/{userId}' },
  { key: 'projects', main: '{scheme}://{host}{/base*}/projects' },
  { key: 'issues', main: '{scheme}://{host}{/base*}/issues' },
  { key: 'news', main: '{scheme}://{host}{/base*}/news' },
  { key: 'activity', main: '{scheme}://{host}{/base*}/activity' },
  // A news item, a version and a forum topic sit under the install root and never name a folder.
  { key: 'home', main: '{scheme}://{host}{/base*}/news/{newsId}' },
  { key: 'home', main: '{scheme}://{host}{/base*}/versions/{versionId}' },
  { key: 'home', main: '{scheme}://{host}{/base*}/boards/{boardId}/topics/{topicId}' },
  { key: 'home', main: '{scheme}://{host}{/base*}' },
])

export const redmine = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { textCase: true, trailingSlash: true },
})
