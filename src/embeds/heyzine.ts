import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// An account's own domain serves its books at the root. A book there can live on that domain
// alone, so the main URL keeps it.
const customHosts = { tenant: ['aflip.in', 'hflip.co'] }

// The viewer serves a book on `heyzine.com` and `cdn.heyzine.com` by its id or its custom slug,
// with or without `.html`, the same bytes either way. A slug the publisher did not write with
// `.html` answers "Page not found" with it, so the main URL writes none. `www` answers 301 to the
// apex. An account's domain serves its books the same way, answers 301 off to the publisher's site
// for a name it does not hold, and 301 from `http` to `https`. The viewer opens on the page a
// `#page/` fragment names.
const embeds = pageRows([
  {
    key: 'flipbook',
    main: 'https://heyzine.com/flip-book/{name}#page/{page}',
    aliases: [
      'https://heyzine.com/flip-book/{name}.html#page/{page}',
      'https://cdn.heyzine.com/flip-book/{name}.html#page/{page}',
      'https://cdn.heyzine.com/flip-book/{name}#page/{page}',
    ],
  },
  {
    key: 'flipbook',
    main: 'https://heyzine.com/flip-book/{name}',
    aliases: [
      'https://heyzine.com/flip-book/{name}.html',
      'https://cdn.heyzine.com/flip-book/{name}.html',
      'https://cdn.heyzine.com/flip-book/{name}',
    ],
  },
  {
    key: 'flipbook',
    main: '{scheme}://{host}/{name}#page/{page}',
    aliases: ['{scheme}://{host}/{name}.html#page/{page}'],
  },
  {
    key: 'flipbook',
    main: '{scheme}://{host}/{name}',
    aliases: ['{scheme}://{host}/{name}.html'],
  },
])

// A player keeps no parameter and no fragment its rows do not name.
const embedOptions = {
  hosts: customHosts,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const heyzine = /* @__PURE__ */ defineTable(embeds, embedOptions)
