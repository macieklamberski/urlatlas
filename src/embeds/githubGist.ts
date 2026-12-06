import { defineTable } from 'urlmason'
import { checks as platformChecks } from '../platforms/githubGist.js'
import { urlRows } from '../utils/rows.js'
import { hexRegex } from '../utils/urls.js'

// A gist id is a number on the oldest gists and hex on the rest.
const checks = { ...platformChecks, id: hexRegex }

// The gist page refuses framing, and `.pibb` serves the same gist as a page any site may frame.
// The `.js` script writes the gist into the page that loads it. `file` picks one file of the gist
// on both. A gist without its owner answers 302 to the owned URL, with the query kept.
const embeds = urlRows([
  {
    key: 'gist',
    main: 'https://gist.github.com/{username}/{id}.pibb{?file}',
    aliases: [
      'https://gist.github.com/{username}/{id}.js{?file}',
      'https://gist.github.com/{username}/{id}',
    ],
  },
  {
    key: 'gist',
    main: 'https://gist.github.com/{id}.pibb{?file}',
    aliases: ['https://gist.github.com/{id}.js{?file}', 'https://gist.github.com/{id}'],
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { ampersandEntity: true, textCase: true, trailingSlash: true },
}

export const githubGist = /* @__PURE__ */ defineTable(embeds, embedOptions)
