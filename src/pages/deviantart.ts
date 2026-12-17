import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { digitsRegex, wordOrHyphenRegex } from '../utils/urls.js'

export const hosts = { exact: ['deviantart.com', 'www.deviantart.com'] }

// A user is named in letters, digits, underscores and hyphens, so a dotted segment is a file of
// the site. The tag row reads /tag/favourites before the favourites row reads it as a user's.
const pages = urlRows([
  { key: 'dailyDeviations', main: 'https://www.deviantart.com/daily-deviations' },
  {
    key: 'tag',
    main: 'https://www.deviantart.com/tag/{tag}',
    aliases: ['https://www.deviantart.com/tag/{tag}{/tail*}'],
  },
  {
    key: 'favourites',
    main: 'https://www.deviantart.com/{username}/favourites',
    checks: { username: wordOrHyphenRegex },
  },
  {
    key: 'folder',
    main: 'https://www.deviantart.com/{username}/gallery/{folderId}{/tail*}',
    checks: { username: wordOrHyphenRegex, folderId: digitsRegex },
  },
  {
    key: 'journal',
    main: 'https://www.deviantart.com/{username}/journal{/tail*}',
    checks: { username: wordOrHyphenRegex },
  },
  {
    key: 'profile',
    main: 'https://www.deviantart.com/{username}{/tail*}',
    checks: { username: wordOrHyphenRegex },
  },
])

export const deviantart = definePageUrls(pages, {
  lenient: { trailingSlash: true, textCase: true },
})
