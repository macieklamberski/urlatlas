import { hosts } from '../platforms/podigee.js'
import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// A show's `/embed` and an episode's `/{episode}/embed` answer 302 to the player, and under `http`
// a 301 to `https` first. Podigee resolves an episode by the number its slug opens with. The embed
// code writes `?context=external`, and a private show's `token`, which the player's configuration
// URL carries on. An embed keeps no other parameter. An episode's page, `/{episode}`, names the
// same episode. The show's fixed `/embed` reads before it.
const embeds = embedRows([
  {
    key: 'episode',
    main: '{scheme}://{host}/{episode}/embed?context=external{&token}',
    aliases: ['{scheme}://{host}/{episode}/embed{?token}'],
    page: 'https://{host}/{episode}',
  },
  {
    key: 'podcast',
    main: '{scheme}://{host}/embed?context=external{&token}',
    aliases: ['{scheme}://{host}/embed{?token}'],
    page: 'https://{host}/',
  },
  {
    key: 'episode',
    main: '{scheme}://{host}/{episode}/embed?context=external{&token}',
    aliases: ['{scheme}://{host}/{episode}{?token}'],
    page: 'https://{host}/{episode}',
  },
])

const embedOptions = {
  hosts,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const podigee = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
