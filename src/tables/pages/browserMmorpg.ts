import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { positiveIntegerRegex } from '../../utils/urls.js'

export const hosts = { exact: ['browsermmorpg.com'] }

// A list of games ends in the id 0 and serves no feed.
export const checks = { gameId: positiveIntegerRegex }

const pages = urlRows([
  {
    key: 'game',
    main: '{scheme}://browsermmorpg.com/game-{slug}--{gameId}',
    aliases: ['{scheme}://browsermmorpg.com/game-{slug}--{gameId}{/tail*}'],
  },
  {
    key: 'articles',
    main: '{scheme}://browsermmorpg.com/articles',
    aliases: ['{scheme}://browsermmorpg.com/articles{/tail*}'],
  },
])

export const browserMmorpg = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})
