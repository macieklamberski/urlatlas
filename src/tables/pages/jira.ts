import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['atlassian.net'] }

// A project key opens with a letter, as ABC.
export const projectKeyRegex = /^[a-z][a-z0-9_]*$/i

// A cloud site is a tenant of atlassian.net, and Confluence serves `/wiki` at its top. Its pages
// that fit no other row read as `cloud`. A Data Center install sits under a context path, so its
// pages are read in any folder. An issue or a project sits up to three segments behind the folder,
// as `/jira/software/c/projects/{key}`, and a Bitbucket project's `/repos` is no Jira page. A link
// to one comment names it in the fragment or in `focusedCommentId`.
const pages = urlRows([
  { key: 'confluence', main: '{scheme}://{host}{/base*}/wiki{/tail*}' },
  {
    key: 'issue',
    main: '{scheme}://{host}{/base*}/browse/{key}-{number}{/tail*}#comment-{commentId}',
    aliases: [
      '{scheme}://{host}{/base*}/{a}/browse/{key}-{number}{/tail*}#comment-{commentId}',
      '{scheme}://{host}{/base*}/{a}/{b}/browse/{key}-{number}{/tail*}#comment-{commentId}',
      '{scheme}://{host}{/base*}/{a}/{b}/{c}/browse/{key}-{number}{/tail*}#comment-{commentId}',
    ],
    checks: { key: projectKeyRegex, number: digitsRegex, commentId: digitsRegex },
  },
  {
    key: 'issue',
    main: '{scheme}://{host}{/base*}/browse/{key}-{number}{/tail*}?focusedCommentId={commentId}',
    aliases: [
      '{scheme}://{host}{/base*}/{a}/browse/{key}-{number}{/tail*}?focusedCommentId={commentId}',
      '{scheme}://{host}{/base*}/{a}/{b}/browse/{key}-{number}{/tail*}?focusedCommentId={commentId}',
      '{scheme}://{host}{/base*}/{a}/{b}/{c}/browse/{key}-{number}{/tail*}?focusedCommentId={commentId}',
    ],
    checks: { key: projectKeyRegex, number: digitsRegex, commentId: digitsRegex },
  },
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
  { key: 'cloud', main: '{scheme}://{tenant}.{domain}{/tail*}' },
  { key: 'site', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const jira = definePageUrls(pages, {
  hosts,
  lenient: { textCase: true },
})
