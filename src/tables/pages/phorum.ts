import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

const settingRegex = /(?:,|%2c)\w+=[^,&#]*/gi

// A thread page adds the id of a message behind a comma.
const pages = urlRows([
  {
    key: 'thread',
    main: '{scheme}://{host}{/base*}/read.php?{forumId},{threadId}',
    aliases: [
      '{scheme}://{host}{/base*}/read.php?{forumId},{threadId},{messageId}',
      '{scheme}://{host}{/base*}/feed.php?{forumId},{threadId}',
    ],
  },
  // The feed of the whole site is that of forum 0, so this row stays above the forums.
  {
    key: 'home',
    main: '{scheme}://{host}{/base*}/index.php',
    aliases: ['{scheme}://{host}{/base*}/feed.php?0'],
  },
  {
    key: 'forum',
    main: '{scheme}://{host}{/base*}/list.php?{forumId}',
    aliases: ['{scheme}://{host}{/base*}/feed.php?{forumId}'],
  },
  // Any other path names no folder, so this row stays apart from `index.php`.
  { key: 'home', main: '{scheme}://{host}{/base*}{/tail*}' },
])

const table = definePageUrls(pages, { lenient: { textCase: true } })

// Phorum writes its settings behind the ids with commas, as `?2,page=2`, which no template can say.
const stripSettings = (url: string): string => {
  return url.replace(settingRegex, '')
}

export const phorum = {
  ...table,
  readUrl: (url, options) => table.readUrl(stripSettings(url), options),
  getMainUrl: (url, options) => table.getMainUrl(stripSettings(url), options),
} satisfies typeof table
