import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { digitsRegex, dotlessRegex } from '../utils/urls.js'

// A document is its numeric id and its slug. The slug holds no dot, so a file behind the document's
// page, as `.pdf`, names no document.
const checks = { documentId: digitsRegex, slug: dotlessRegex }

// The embed host renders every route as an embed. The old viewer's `.html` path redirects to it,
// and the old snippet's `DV.load` script and the document's page name the same document. A page or
// a note of a document has a player of its own, and the old host wrote a note as `.html` behind
// the document.
const embeds = pageRows([
  {
    key: 'document',
    main: 'https://embed.documentcloud.org/documents/{documentId}-{slug}/',
    aliases: [
      'https://www.documentcloud.org/documents/{documentId}-{slug}.html',
      'https://www.documentcloud.org/documents/{documentId}-{slug}.js',
      'https://www.documentcloud.org/documents/{documentId}-{slug}',
    ],
  },
  {
    key: 'page',
    main: 'https://embed.documentcloud.org/documents/{documentId}/pages/{page}/',
  },
  {
    key: 'note',
    main: 'https://embed.documentcloud.org/documents/{documentId}/annotations/{note}/',
    aliases: [
      'https://www.documentcloud.org/documents/{documentId}-{slug}/annotations/{note}.html',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { ampersandEntity: true, trailingSlash: true },
}

export const documentcloud = /* @__PURE__ */ defineTable(embeds, embedOptions)
