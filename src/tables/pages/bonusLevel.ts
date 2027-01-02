import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['bonuslevel.org'] }

// A game's feed leaves out the slug of its page, and the page without it only redirects to the one
// with it, so the feed reads as the list of games.
const pages = urlRows([
  {
    key: 'game',
    main: '{scheme}://bonuslevel.org/games/game_{slug}_{gameId}.html',
    aliases: ['{scheme}://bonuslevel.org/games/play_{slug}_{gameId}.html'],
  },
  {
    key: 'games',
    main: '{scheme}://bonuslevel.org/games/',
    aliases: [
      '{scheme}://bonuslevel.org/feed/levels_{gameId}.html',
      '{scheme}://bonuslevel.org{/tail*}',
    ],
  },
])

export const bonusLevel = definePageUrls(pages, { hosts })
