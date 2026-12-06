import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The apex and www answer 301 onto puzzleme.amuselabs.com. Other subdomains, such as `cdn3.`,
// serve their own sets under the same path, which puzzleme.amuselabs.com answers with an error
// page, so they are left out.
const hosts = { exact: ['amuselabs.com', 'www.amuselabs.com', 'puzzleme.amuselabs.com'] }

// The embed is `/pmm/{kind}`, where the kind names the game, and it finds a puzzle by its id
// within the publisher's set. `embed=1` turns the page into the embed, without the
// site's own chrome, so the main URL writes it where a frame left it out. The route and the kind
// answer 404 in capitals and with a trailing slash.
const embeds = embedRows([
  {
    key: 'puzzle',
    main: 'https://puzzleme.amuselabs.com/pmm/{kind}?id={id}&set={set}&embed=1',
    aliases: [
      '{scheme}://{host}/pmm/{kind}?id={id}&set={set}&embed=1',
      '{scheme}://{host}/pmm/{kind}?id={id}&set={set}',
    ],
    page: 'https://puzzleme.amuselabs.com/pmm/{kind}?id={id}&set={set}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts,
  isQueryKept: false,
  isFragmentKept: false,
}

export const puzzleme = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
