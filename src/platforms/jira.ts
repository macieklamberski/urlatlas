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
  { key: 'cloud', main: '{scheme}://{tenant}.{domain}{/tail*}' },
  { key: 'confluence', main: '{root}/wiki{/tail*}' },
  {
    key: 'issue',
    main: '{root}/browse/{key}-{number}{/tail*}',
    aliases: [
      '{root}/{a}/browse/{key}-{number}{/tail*}',
      '{root}/{a}/{b}/browse/{key}-{number}{/tail*}',
      '{root}/{a}/{b}/{c}/browse/{key}-{number}{/tail*}',
    ],
    checks: { key: projectKeyRegex, number: digitsRegex },
  },
  {
    key: 'repos',
    main: '{root}/projects/{key}/repos{/tail*}',
    aliases: [
      '{root}/{a}/projects/{key}/repos{/tail*}',
      '{root}/{a}/{b}/projects/{key}/repos{/tail*}',
      '{root}/{a}/{b}/{c}/projects/{key}/repos{/tail*}',
    ],
  },
  {
    key: 'project',
    main: '{root}/projects/{key}{/tail*}',
    aliases: [
      '{root}/{a}/projects/{key}{/tail*}',
      '{root}/{a}/{b}/projects/{key}{/tail*}',
      '{root}/{a}/{b}/{c}/projects/{key}{/tail*}',
    ],
    checks: { key: projectKeyRegex },
  },
  { key: 'app', main: '{root}/jira{/tail*}' },
  { key: 'app', main: '{root}/secure{/tail*}' },
  { key: 'app', main: '{root}/issues{/tail*}' },
  { key: 'site', main: '{root}{/tail*}' },
])

export const jira = {
  hosts,
  feeds: defineFeedUrls('jira', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
