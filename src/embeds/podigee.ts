import { defineTable } from 'urlmason'
import { hosts } from '../platforms/podigee.js'
import { urlRows } from '../utils/rows.js'

// A show's `/embed` and an episode's `/{episode}/embed` answer 302 to the player, and under `http`
// a 301 to `https` first. Podigee resolves an episode by the number its slug opens with. The embed
// code writes `?context=external`, and a private show's `token`, which the player's configuration
// URL carries on. An embed keeps no other parameter. An episode's page, `/{episode}`, names the
// same episode. The show's fixed `/embed` reads before it.
const embeds = urlRows([
  {
    key: 'episode',
    main: '{scheme}://{host}/{episode}/embed?context=external{&token}',
    aliases: ['{scheme}://{host}/{episode}/embed{?token}'],
  },
  {
    key: 'podcast',
    main: '{scheme}://{host}/embed?context=external{&token}',
    aliases: ['{scheme}://{host}/embed{?token}'],
  },
  {
    key: 'episode',
    main: '{scheme}://{host}/{episode}/embed?context=external{&token}',
    aliases: ['{scheme}://{host}/{episode}{?token}'],
  },
])

const embedOptions = {
  hosts,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const podigee = /* @__PURE__ */ defineTable(embeds, embedOptions)
