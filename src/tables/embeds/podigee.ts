import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { hosts } from '../pages/podigee.js'

// A show's `/embed` and an episode's `/{episode}/embed` answer 302 to the player, and under `http`
// a 301 to `https` first. Podigee resolves an episode by the number its slug opens with. The embed
// code writes `?context=external`. An episode's page, `/{episode}`, names the same episode. The
// show's fixed `/embed` reads before it.
const embeds = embedRows([
  {
    key: 'episode',
    main: 'https://{host}/{episode}/embed?context=external',
    aliases: ['{scheme}://{host}/{episode}/embed'],
    page: { main: 'https://{host}/{episode}' },
  },
  {
    key: 'podcast',
    main: 'https://{host}/embed?context=external',
    aliases: ['{scheme}://{host}/embed'],
    page: { main: 'https://{host}/' },
  },
  {
    key: 'episode',
    main: 'https://{host}/{episode}/embed?context=external',
    aliases: ['{scheme}://{host}/{episode}'],
    page: { main: 'https://{host}/{episode}' },
  },
])

const embedOptions = {
  hosts,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const podigee = defineEmbedUrls(embeds, embedOptions)
