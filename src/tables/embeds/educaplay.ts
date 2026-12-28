import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// Each language is its own subdomain, as `es.` and `fr.`, and the apex answers 301 to www. The
// player's own texts follow the game's language, not the host's, so the main URL stays on www.
const hosts = { subdomain: ['educaplay.com'] }

// A game id is a number, which ends it before the slug's own hyphens.
const checks = { id: digitsRegex }

// The game frame names the game by its id, and a wrong slug answers 301 to the game's own. Each
// language host frames it under its own route word and pages it under its own resources route.
// The retired html5 embed `/{lang}/{resources}/{id}/html5/{slug}.htm` answers 404, and its id and
// slug play on the frame. The route words answer in lowercase only.
const embeds = embedRows([
  {
    key: 'game',
    main: 'https://www.educaplay.com/game/{id}-{slug}.html',
    aliases: [
      '{scheme}://{host}/game/{id}-{slug}.html',
      '{scheme}://{host}/juego/{id}-{slug}.html',
      '{scheme}://{host}/jeu/{id}-{slug}.html',
      '{scheme}://{host}/learning-resources/{id}-{slug}.html',
      '{scheme}://{host}/recursos-educativos/{id}-{slug}.html',
      '{scheme}://{host}/ressources-pedagogiques/{id}-{slug}.html',
      '{scheme}://{host}/{lang}/{resources}/{id}/html5/{slug}.htm',
    ],
    page: { main: 'https://www.educaplay.com/learning-resources/{id}-{slug}.html' },
  },
])

const embedOptions = {
  hosts,
  checks,
  isQueryKept: false,
  lenient: { textCase: true },
}

export const educaplay = defineEmbedUrls(embeds, embedOptions)
