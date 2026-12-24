import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

export const hosts = { exact: ['note.com', 'note.mu'] }

// A note name carries no dot, so a dotted segment such as robots.txt is a file of the site.
export const checks = { username: dotlessRegex }

// A hashtag page redirects to /tag/{tag}. A note sits under its author, as /{username}/n/{note}.
// The feed of featured notes reads as the home page.
const pages = urlRows([
  {
    key: 'hashtag',
    main: '{scheme}://{host}/hashtag/{tag}{/tail*}',
    aliases: ['{scheme}://{host}/tag/{tag}{/tail*}'],
  },
  { key: 'magazine', main: '{scheme}://{host}/{username}/m/{magazine}{/tail*}' },
  { key: 'note', main: '{scheme}://{host}/{username}/n/{note}{/tail*}' },
  { key: 'home', main: '{scheme}://{host}', aliases: ['{scheme}://{host}/rss'] },
  { key: 'user', main: '{scheme}://{host}/{username}{/tail*}' },
])

export const note = definePageUrls(pages, { hosts, checks, lenient: { textCase: true } })
