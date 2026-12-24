import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// Every language host of slideshare.net, as `de.` and `fr.`, serves the same routes.
const embedHosts = { subdomain: ['slideshare.net'] }

// A deck's numeric id is digits, which tells the route it names from the `key` route beside it.
const checks = { deckId: digitsRegex }

// The embed names a deck by its embed key. The route it replaced names the deck by its numeric
// id and answers with a redirect to a key the server assigns, so it stays its own main URL. Some
// feeds put `&doc=` where the `?` belonged, behind the id. The owner's page, `/{account}`, is the
// author's profile.
const embeds = embedRows([
  {
    key: 'deck',
    main: 'https://www.slideshare.net/slideshow/embed_code/key/{embedKey}',
    aliases: ['{scheme}://{host}/slideshow/embed_code/key/{embedKey}'],
    profile: { main: 'https://www.slideshare.net/{account}' },
  },
  {
    key: 'deck',
    main: 'https://www.slideshare.net/slideshow/embed_code/{deckId}',
    aliases: [
      '{scheme}://{host}/slideshow/embed_code/{deckId}',
      '{scheme}://{host}/slideshow/embed_code/{deckId}&{settings}',
    ],
    profile: { main: 'https://www.slideshare.net/{account}' },
  },
])

const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const slideshare = defineEmbedUrls(embeds, embedOptions)
