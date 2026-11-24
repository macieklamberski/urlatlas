import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['atlassian.net'] }

// A project key opens with a letter, as ABC.
const projectKeyRegex = /^[a-z][a-z0-9_]+$/i

// A Data Center install runs on its own host, under a root its page names.
const feeds = feedRows([
  {
    key: 'project',
    main: '{root}/activity?key={key}',
    aliases: ['{root}/plugins/servlet/streams?key={key}'],
  },
  { key: 'site', main: '{root}/activity', aliases: ['{root}/plugins/servlet/streams'] },
  // An issue's XML view is an RSS document of that one issue. Its key is the project key, a hyphen
  // and the issue's number, as ABC-12.
  {
    key: 'issue',
    main: '{root}/si/jira.issueviews:issue-xml/{key}-{number}/{key}-{number}.xml',
    format: 'rss',
    checks: { key: projectKeyRegex, number: digitsRegex },
  },
])

// A cloud site is a tenant of atlassian.net, and Confluence serves `/wiki` at its root. A Data
// Center install sits under a context path, so its pages are read at any root. An issue or a
// project sits up to three segments behind the root, as `/jira/software/c/projects/{key}`, and a
// Bitbucket project's `/repos` is no Jira page.
const pages = pageRows([
  { key: 'cloud', main: '{scheme}://{tenant}.{domain}/{*}' },
  { key: 'confluence', main: '{root}/wiki/{*}' },
  {
    key: 'issue',
    main: '{root}/browse/{key}-{number}/{*}',
    aliases: [
      '{root}/{a}/browse/{key}-{number}/{*}',
      '{root}/{a}/{b}/browse/{key}-{number}/{*}',
      '{root}/{a}/{b}/{c}/browse/{key}-{number}/{*}',
    ],
    checks: { key: projectKeyRegex, number: digitsRegex },
  },
  {
    key: 'repos',
    main: '{root}/projects/{key}/repos/{*}',
    aliases: [
      '{root}/{a}/projects/{key}/repos/{*}',
      '{root}/{a}/{b}/projects/{key}/repos/{*}',
      '{root}/{a}/{b}/{c}/projects/{key}/repos/{*}',
    ],
  },
  {
    key: 'project',
    main: '{root}/projects/{key}/{*}',
    aliases: [
      '{root}/{a}/projects/{key}/{*}',
      '{root}/{a}/{b}/projects/{key}/{*}',
      '{root}/{a}/{b}/{c}/projects/{key}/{*}',
    ],
    checks: { key: projectKeyRegex },
  },
  { key: 'app', main: '{root}/jira/{*}' },
  { key: 'app', main: '{root}/secure/{*}' },
  { key: 'app', main: '{root}/issues/{*}' },
  { key: 'site', main: '{root}/{*}' },
])

export const jira = {
  hosts,
  feeds: defineFeedUrls('jira', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts, isRootAtOrigin: true }),
} satisfies Platform
