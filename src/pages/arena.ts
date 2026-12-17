import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['are.na', 'www.are.na'] }

// The views of a profile read as the profile above the channel row, so `/alice/followers` names no
// channel. The profile feed sits at /{username}/feed/rss, so `feed` is one of them.
const pages = urlRows([
  { key: 'editorial', main: 'https://www.are.na/editorial{/tail*}' },
  {
    key: 'profile',
    main: 'https://www.are.na/{username}/feed{/tail*}',
    aliases: [
      'https://www.are.na/{username}/all{/tail*}',
      'https://www.are.na/{username}/blocks{/tail*}',
      'https://www.are.na/{username}/channels{/tail*}',
      'https://www.are.na/{username}/followers{/tail*}',
      'https://www.are.na/{username}/following{/tail*}',
      'https://www.are.na/{username}/groups{/tail*}',
      'https://www.are.na/{username}/index{/tail*}',
      'https://www.are.na/{username}/table{/tail*}',
    ],
  },
  { key: 'channel', main: 'https://www.are.na/{username}/{channel}{/tail*}' },
  { key: 'profile', main: 'https://www.are.na/{username}{/tail*}' },
])

export const arena = definePageUrls(pages, { lenient: { textCase: true } })
