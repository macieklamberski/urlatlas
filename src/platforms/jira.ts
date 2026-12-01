import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenant: ['atlassian.net'] }

// A project key opens with a letter, as ABC.
const projectKeyRegex = /^[a-z][a-z0-9_]*$/i

// A Data Center install runs on its own host, in a folder its page names.
const feeds = feedRows([
  {
    key: 'project',
    main: '{scheme}://{host}{/base*}/activity?key={key}',
    aliases: ['{scheme}://{host}{/base*}/plugins/servlet/streams?key={key}'],
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/activity',
    aliases: ['{scheme}://{host}{/base*}/plugins/servlet/streams'],
  },
  // An issue's XML view is an RSS document of that one issue. Its key is the project key, a hyphen
  // and the issue's number, as ABC-12.
  {
    key: 'issue',
    main: '{scheme}://{host}{/base*}/si/jira.issueviews:issue-xml/{key}-{number}/{key}-{number}.xml',
    format: 'rss',
    checks: { key: projectKeyRegex, number: digitsRegex },
  },
])

// A cloud site is a tenant of atlassian.net, and Confluence serves `/wiki` at its top. A Data
// Center install sits under a context path, so its pages are read in any folder. An issue or a
// project sits up to three segments behind the folder, as `/jira/software/c/projects/{key}`, and a
// Bitbucket project's `/repos` is no Jira page.
const pages = pageRows([
  { key: 'cloud', main: '{scheme}://{tenant}.{domain}{/tail*}' },
  { key: 'confluence', main: '{scheme}://{host}{/base*}/wiki{/tail*}' },
  {
    key: 'issue',
    main: '{scheme}://{host}{/base*}/browse/{key}-{number}{/tail*}',
    aliases: [
      '{scheme}://{host}{/base*}/{a}/browse/{key}-{number}{/tail*}',
      '{scheme}://{host}{/base*}/{a}/{b}/browse/{key}-{number}{/tail*}',
      '{scheme}://{host}{/base*}/{a}/{b}/{c}/browse/{key}-{number}{/tail*}',
    ],
    checks: { key: projectKeyRegex, number: digitsRegex },
  },
  {
    key: 'repos',
    main: '{scheme}://{host}{/base*}/projects/{key}/repos{/tail*}',
    aliases: [
      '{scheme}://{host}{/base*}/{a}/projects/{key}/repos{/tail*}',
      '{scheme}://{host}{/base*}/{a}/{b}/projects/{key}/repos{/tail*}',
      '{scheme}://{host}{/base*}/{a}/{b}/{c}/projects/{key}/repos{/tail*}',
    ],
  },
  {
    key: 'project',
    main: '{scheme}://{host}{/base*}/projects/{key}{/tail*}',
    aliases: [
      '{scheme}://{host}{/base*}/{a}/projects/{key}{/tail*}',
      '{scheme}://{host}{/base*}/{a}/{b}/projects/{key}{/tail*}',
      '{scheme}://{host}{/base*}/{a}/{b}/{c}/projects/{key}{/tail*}',
    ],
    checks: { key: projectKeyRegex },
  },
  { key: 'app', main: '{scheme}://{host}{/base*}/jira{/tail*}' },
  { key: 'app', main: '{scheme}://{host}{/base*}/secure{/tail*}' },
  { key: 'app', main: '{scheme}://{host}{/base*}/issues{/tail*}' },
  { key: 'site', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const jiraFeeds = defineFeedUrls('jira', feeds, { hosts })

export const jiraPages = definePageUrls(pages, { hosts })

export const jira = definePlatform({
  hosts,
  feeds: jiraFeeds,
  pages: jiraPages,
})
