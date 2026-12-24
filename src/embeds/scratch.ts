import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// `alpha` is the retired Scratch 2.0 host, which no longer resolves, and its project ids are the
// main site's. The subdomains `assets`, `cdn2` and `uploads` serve files, so only the page hosts
// are listed.
const embedHosts = { exact: ['scratch.mit.edu', 'alpha.scratch.mit.edu'] }

// The player answers the same shell for any id, and the project API names the id. The legacy
// `/projects/embed/{id}/` answers 301 onto the player. The project's page and any page under it,
// such as its editor, name the same project. The page and the editor refuse framing.
const embeds = embedRows([
  {
    key: 'project',
    main: 'https://scratch.mit.edu/projects/{id}/embed',
    aliases: [
      '{scheme}://{host}/projects/embed/{id}{/tail*}',
      '{scheme}://{host}/projects/{id}{/tail*}',
    ],
    page: { main: 'https://scratch.mit.edu/projects/{id}/' },
  },
])

const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const scratch = defineEmbedUrls(embeds, embedOptions)
