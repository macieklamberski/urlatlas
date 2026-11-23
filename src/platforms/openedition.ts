import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['journals.openedition.org'] }

// A journal name carries no dot, so a dotted segment such as feed.php is a file of the site.
const checks = { journal: dotlessRegex }

// Each feed also answers at `backend.html` and at the journal home with `page=backend`. The
// documents feed narrows to one entity, such as an issue, by `identity`, and to one index entry
// by `idcontainer`. The page URL does not say which kind of entity it shows, and an article id
// gives an empty feed, so those two are claimed and never built.
const feeds = feedRows([
  {
    key: 'documents',
    main: 'https://journals.openedition.org/{journal}/backend?format=rssdocuments',
    aliases: [
      'https://journals.openedition.org/{journal}/backend.html?format=rssdocuments',
      'https://journals.openedition.org/{journal}/?page=backend&format=rssdocuments',
    ],
  },
  {
    key: 'entity',
    main: 'https://journals.openedition.org/{journal}/backend?format=rssdocuments&identity={entity}',
    aliases: [
      'https://journals.openedition.org/{journal}/backend.html?format=rssdocuments&identity={entity}',
      'https://journals.openedition.org/{journal}/?page=backend&format=rssdocuments&identity={entity}',
    ],
  },
  {
    key: 'index-entry',
    main: 'https://journals.openedition.org/{journal}/backend?format=rssdocuments&idcontainer={entry}',
    aliases: [
      'https://journals.openedition.org/{journal}/backend.html?format=rssdocuments&idcontainer={entry}',
      'https://journals.openedition.org/{journal}/?page=backend&format=rssdocuments&idcontainer={entry}',
    ],
  },
  {
    key: 'issues',
    main: 'https://journals.openedition.org/{journal}/backend?format=rssnumeros',
    aliases: [
      'https://journals.openedition.org/{journal}/backend.html?format=rssnumeros',
      'https://journals.openedition.org/{journal}/?page=backend&format=rssnumeros',
    ],
  },
  {
    key: 'reviews',
    main: 'https://journals.openedition.org/{journal}/backend?format=rssdocuments&type=review',
    aliases: [
      'https://journals.openedition.org/{journal}/backend.html?format=rssdocuments&type=review',
      'https://journals.openedition.org/{journal}/?page=backend&format=rssdocuments&type=review',
    ],
  },
])

// A journal page is read on the host as written, never with `www` in front of it.
const pages = pageRows([
  {
    key: 'journal',
    main: '{scheme}://{host}/{journal}/{*}',
    checks: { host: /^journals\.openedition\.org$/ },
  },
])

export const openedition = {
  hosts,
  feeds: defineFeedUrls('openedition', feeds, { checks }),
  pages: defineUrls(pages, { hosts, checks, isFallThrough: true }),
} satisfies Platform
