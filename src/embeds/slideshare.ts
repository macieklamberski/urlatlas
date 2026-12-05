import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// Every language host of slideshare.net, as `de.` and `fr.`, serves the same routes.
const playerHosts = { subdomain: ['slideshare.net'] }

// A deck's numeric id is digits, which tells the route it names from the `key` route beside it.
const checks = { deckId: digitsRegex }

// The player names a deck by its embed key. The route it replaced names the deck by its numeric
// id and answers with a redirect to a key the server assigns, so it stays its own main URL. Some
// feeds put `&doc=` where the `?` belonged, behind the id.
const embeds = pageRows([
  {
    key: 'deck',
    main: 'https://www.slideshare.net/slideshow/embed_code/key/{embedKey}',
    aliases: ['{scheme}://{host}/slideshow/embed_code/key/{embedKey}'],
  },
  {
    key: 'deck',
    main: 'https://www.slideshare.net/slideshow/embed_code/{deckId}',
    aliases: [
      '{scheme}://{host}/slideshow/embed_code/{deckId}',
      '{scheme}://{host}/slideshow/embed_code/{deckId}&{settings}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: playerHosts,
  checks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const slideshare = /* @__PURE__ */ defineTable(embeds, embedOptions)
