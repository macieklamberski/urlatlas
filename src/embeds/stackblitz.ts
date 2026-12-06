import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

// The host serves files too, and no project slug holds a dot.
const checks = { id: dotlessRegex }

// `embed=1` opens the project's page as the embed view. The retired `/run/{id}` answers 404, and
// the same project plays on `/edit/{id}`. The page answers 301 from www, from a trailing slash and
// from http, and 404 from its route word in capitals. `file` names the file the editor opens on,
// once per tab, `initialpath` the path the preview loads and `startScript` the script it runs.
const embeds = embedRows([
  {
    key: 'project',
    main: 'https://stackblitz.com/edit/{id}?embed=1{&file,initialpath,startScript}',
    aliases: [
      'https://stackblitz.com/edit/{id}{?file,initialpath,startScript}',
      'https://stackblitz.com/run/{id}{?file,initialpath,startScript}',
    ],
    page: 'https://stackblitz.com/edit/{id}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { ampersandEntity: true, hostWww: true, textCase: true, trailingSlash: true },
}

export const stackblitz = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
