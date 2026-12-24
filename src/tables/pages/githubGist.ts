import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

export const hosts = { exact: ['gist.github.com'] }

// A GitHub name carries no dot, so a dotted segment such as robots.txt is a file of the site.
export const checks = { username: dotlessRegex }

// A gist page and the /public and /secret listings are pages of their user, as is the user's feed.
const pages = urlRows([
  {
    key: 'discover',
    main: '{scheme}://{host}/discover',
    aliases: ['{scheme}://{host}/discover.atom'],
  },
  {
    key: 'starred',
    main: '{scheme}://{host}/{username}/starred',
    aliases: ['{scheme}://{host}/{username}/starred.atom'],
  },
  {
    key: 'forks',
    main: '{scheme}://{host}/{username}/forks',
    aliases: ['{scheme}://{host}/{username}/forked', '{scheme}://{host}/{username}/forked.atom'],
  },
  {
    key: 'user',
    main: '{scheme}://{host}/{username}{/tail*}',
    aliases: [
      '{scheme}://{host}/{username}.atom',
      '{scheme}://{host}/{username}/forks.atom',
      '{scheme}://{host}/{username}/public.atom',
    ],
  },
])

export const githubGist = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { hostWww: false, trailingSlash: true, textCase: true },
})
