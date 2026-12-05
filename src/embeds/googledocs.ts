import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// A doc published to the web is framed on `/pub` by its publish token under `/d/e/`, or by its
// Drive id, and `embedded` drops the published-by header and footer. The retired
// `/document/pub?id=` answers 301 to the Drive id's `/pub`. A doc shared by link is framed on
// `/preview` by its Drive id, and its editor and the bare doc path name the same doc. `tab` picks
// the tab that shows. A Workspace prefix, `/a/{domain}/`, only picks the sign-in. The server
// matches route words in lowercase only and answers 404 from a trailing slash on `/preview`.
const embeds = pageRows([
  {
    key: 'published',
    main: 'https://docs.google.com/document/d/e/{token}/pub{?embedded}',
    aliases: ['https://docs.google.com/a/{workspace}/document/d/e/{token}/pub{?embedded}'],
  },
  {
    key: 'published',
    main: 'https://docs.google.com/document/d/{docId}/pub{?embedded}',
    aliases: [
      'https://docs.google.com/a/{workspace}/document/d/{docId}/pub{?embedded}',
      'https://docs.google.com/document/pub?id={docId}{&embedded}',
    ],
  },
  {
    key: 'document',
    main: 'https://docs.google.com/document/d/{docId}/preview{?tab}',
    aliases: [
      'https://docs.google.com/document/d/{docId}/edit{?tab}',
      'https://docs.google.com/document/d/{docId}/{?tab}',
      'https://docs.google.com/document/d/{docId}{?tab}',
      'https://docs.google.com/a/{workspace}/document/d/{docId}/preview{?tab}',
      'https://docs.google.com/a/{workspace}/document/d/{docId}/edit{?tab}',
      'https://docs.google.com/a/{workspace}/document/d/{docId}/{?tab}',
      'https://docs.google.com/a/{workspace}/document/d/{docId}{?tab}',
    ],
  },
])

// A player keeps no parameter its rows do not name. A fragment names a heading or a bookmark the
// doc opens at.
const embedOptions = {
  isQueryKept: false,
}

export const googledocs = /* @__PURE__ */ defineTable(embeds, embedOptions)
