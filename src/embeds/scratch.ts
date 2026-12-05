import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// `alpha` is the retired Scratch 2.0 host, which no longer resolves, and its project ids are the
// main site's. The subdomains `assets`, `cdn2` and `uploads` serve files, so only the page hosts
// are listed.
const playerHosts = { exact: ['scratch.mit.edu', 'alpha.scratch.mit.edu'] }

// The player answers the same shell for any id, and the project API names the id. The legacy
// `/projects/embed/{id}/` answers 301 onto the player. The project's page, its editor and its
// fullscreen view name the same project, and refuse framing.
const embeds = pageRows([
  {
    key: 'project',
    main: 'https://scratch.mit.edu/projects/{id}/embed',
    aliases: [
      '{scheme}://{host}/projects/{id}/embed',
      '{scheme}://{host}/projects/embed/{id}/',
      '{scheme}://{host}/projects/{id}/editor',
      '{scheme}://{host}/projects/{id}/fullscreen',
      '{scheme}://{host}/projects/{id}/',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: playerHosts,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const scratch = /* @__PURE__ */ defineTable(embeds, embedOptions)
