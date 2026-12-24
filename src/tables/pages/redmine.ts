import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// Planio hosts an install on a site subdomain of either domain. An install on its own domain is
// known only by its marker, so its feeds are built here but not claimed.
export const hosts = { tenant: ['plan.io', 'planio.com'] }

// An issue id, a user id and a forum id are digits.
export const checks = {
  issueId: digitsRegex,
  userId: digitsRegex,
  boardId: digitsRegex,
  queryId: digitsRegex,
}

// The home link of the top menu names the install root, which can be a folder such as /redmine.
// Every page sits under it. The activity feed of one user reads as that user's page. A saved
// query, `query_id`, is an issue list of its own.
const pages = urlRows([
  {
    key: 'project-issues',
    main: '{scheme}://{host}{/base*}/projects/{project}/issues?query_id={queryId}',
    aliases: ['{scheme}://{host}{/base*}/projects/{project}/issues.atom?query_id={queryId}'],
  },
  {
    key: 'project-issues',
    main: '{scheme}://{host}{/base*}/projects/{project}/issues',
    aliases: ['{scheme}://{host}{/base*}/projects/{project}/issues.atom'],
  },
  {
    key: 'project-news',
    main: '{scheme}://{host}{/base*}/projects/{project}/news',
    aliases: ['{scheme}://{host}{/base*}/projects/{project}/news.atom'],
  },
  {
    key: 'project-activity',
    main: '{scheme}://{host}{/base*}/projects/{project}/activity',
    aliases: [
      '{scheme}://{host}{/base*}/projects/{project}/activity.atom',
      '{scheme}://{host}{/base*}/projects/{project}/activity.atom?user_id={userId}',
    ],
  },
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}/projects/{project}/boards/{boardId}{/tail*}',
    aliases: ['{scheme}://{host}{/base*}/projects/{project}/boards/{boardId}.atom'],
  },
  { key: 'repository', main: '{scheme}://{host}{/base*}/projects/{project}/repository{/tail*}' },
  { key: 'project', main: '{scheme}://{host}{/base*}/projects/{project}{/tail*}' },
  {
    key: 'issue',
    main: '{scheme}://{host}{/base*}/issues/{issueId}{/tail*}',
    aliases: ['{scheme}://{host}{/base*}/issues/{issueId}.atom'],
  },
  {
    key: 'user',
    main: '{scheme}://{host}{/base*}/users/{userId}',
    aliases: ['{scheme}://{host}{/base*}/activity.atom?user_id={userId}'],
  },
  {
    key: 'projects',
    main: '{scheme}://{host}{/base*}/projects',
    aliases: ['{scheme}://{host}{/base*}/projects.atom'],
  },
  {
    key: 'issues',
    main: '{scheme}://{host}{/base*}/issues?query_id={queryId}',
    aliases: ['{scheme}://{host}{/base*}/issues.atom?query_id={queryId}'],
  },
  {
    key: 'issues',
    main: '{scheme}://{host}{/base*}/issues',
    aliases: ['{scheme}://{host}{/base*}/issues.atom'],
  },
  {
    key: 'news',
    main: '{scheme}://{host}{/base*}/news',
    aliases: ['{scheme}://{host}{/base*}/news.atom'],
  },
  {
    key: 'activity',
    main: '{scheme}://{host}{/base*}/activity',
    aliases: ['{scheme}://{host}{/base*}/activity.atom'],
  },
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
