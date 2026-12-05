import { isLocaleOrRegion } from 'trousse'
import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// `tenor.co` serves the same player and answers 301 from its GIF pages onto `tenor.com`.
// `media.tenor.com` serves the GIF's files and no player.
const embedHosts = { exact: ['tenor.com', 'tenor.co'] }

const checks = { language: isLocaleOrRegion }

// Tenor's oEmbed writes the frame `/embed/{id}`. The GIF's page names the same post behind its
// name or alone, the id after the name's last hyphen, and a language in front of the page route
// names it too.
const embeds = pageRows([
  {
    key: 'post',
    main: 'https://tenor.com/embed/{id}',
    aliases: [
      '{scheme}://{host}/embed/{id}',
      '{scheme}://{host}/view/{slug}-{id}',
      '{scheme}://{host}/view/{id}',
      '{scheme}://{host}/{language}/view/{slug}-{id}',
      '{scheme}://{host}/{language}/view/{id}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const tenor = /* @__PURE__ */ defineTable(embeds, embedOptions)
