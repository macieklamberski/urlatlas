import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex, wordOrHyphenRegex } from '../../utils/urls.js'

export const hosts = { exact: ['deviantart.com', 'www.deviantart.com'] }

// A fixed `type=journal` in the journal row would refuse every other type on the rows below it.
const journalRegex = /^journal$/i

// A user is named in letters, digits, underscores and hyphens, so a dotted segment is a file of
// the site. The tag row reads /tag/favourites before the favourites row reads it as a user's.
// A feed URL reads as the page it follows, with or without search terms after its name.
const pages = urlRows([
  {
    key: 'dailyDeviations',
    main: '{scheme}://www.deviantart.com/daily-deviations',
    aliases: ['{scheme}://backend.deviantart.com/rss.xml?q=special:dd'],
  },
  {
    key: 'tag',
    main: '{scheme}://www.deviantart.com/tag/{tag}',
    aliases: [
      '{scheme}://www.deviantart.com/tag/{tag}{/tail*}',
      '{scheme}://backend.deviantart.com/rss.xml?q=tag:{tag}',
      '{scheme}://backend.deviantart.com/rss.xml?q=tag:{tag} {terms}',
    ],
  },
  {
    key: 'favourites',
    main: '{scheme}://www.deviantart.com/{username}/favourites',
    aliases: [
      '{scheme}://backend.deviantart.com/rss.xml?q=favby:{username}',
      '{scheme}://backend.deviantart.com/rss.xml?q=favby:{username} {terms}',
      '{scheme}://backend.deviantart.com/rss.xml?q=favby:{username}/{folderId}',
      '{scheme}://backend.deviantart.com/rss.xml?q=favby:{username}/{folderId} {terms}',
    ],
    checks: { username: wordOrHyphenRegex },
  },
  {
    key: 'folder',
    main: '{scheme}://www.deviantart.com/{username}/gallery/{folderId}{/tail*}',
    aliases: [
      '{scheme}://backend.deviantart.com/rss.xml?q=gallery:{username}/{folderId}',
      '{scheme}://backend.deviantart.com/rss.xml?q=gallery:{username}/{folderId} {terms}',
    ],
    checks: { username: wordOrHyphenRegex, folderId: digitsRegex },
  },
  {
    key: 'journal',
    main: '{scheme}://www.deviantart.com/{username}/journal{/tail*}',
    aliases: [
      '{scheme}://backend.deviantart.com/rss.xml?type={type}&q=by:{username}',
      '{scheme}://backend.deviantart.com/rss.xml?type={type}&q=by:{username} {terms}',
    ],
    checks: { username: wordOrHyphenRegex, type: journalRegex },
  },
  {
    key: 'profile',
    main: '{scheme}://www.deviantart.com/{username}{/tail*}',
    aliases: [
      '{scheme}://backend.deviantart.com/rss.xml?q=by:{username}',
      '{scheme}://backend.deviantart.com/rss.xml?q=by:{username} {terms}',
      '{scheme}://backend.deviantart.com/rss.xml?q=gallery:{username}',
      '{scheme}://backend.deviantart.com/rss.xml?q=gallery:{username} {terms}',
    ],
    checks: { username: wordOrHyphenRegex },
  },
])

export const deviantart = definePageUrls(pages, {
  lenient: { trailingSlash: true, textCase: true },
})
