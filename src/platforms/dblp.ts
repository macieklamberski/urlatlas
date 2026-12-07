import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['dblp.org', 'dblp.uni-trier.de'] }

// A venue type is a conference or a journal. A series page links a stream feed that answers 404.
const venueTypeRegex = /^(?:conf|journals)$/

// A venue or person segment with a dot in it is a file, as `index.html` on a type index, which
// names no venue.
const checks = { type: venueTypeRegex, venue: dotlessRegex, personId: dotlessRegex }

// The dblp.uni-trier.de mirror serves every path dblp.org serves. On 2026-12-07 its person and
// venue feeds held the same items as dblp.org's, and their self links named dblp.org.
const feeds = feedRows([
  {
    key: 'venue',
    main: 'https://dblp.org/feed/streams/{type}/{venue}.rss',
    aliases: ['https://dblp.uni-trier.de/feed/streams/{type}/{venue}.rss'],
  },
  {
    key: 'person',
    main: 'https://dblp.org/pid/{group}/{personId}.rss',
    aliases: ['https://dblp.uni-trier.de/pid/{group}/{personId}.rss'],
  },
  // The new issues and volumes of every venue. `/feed/` serves the same bytes.
  {
    key: 'updates',
    main: 'https://dblp.org/feed/new.rss',
    aliases: [
      'https://dblp.org/feed/',
      'https://dblp.uni-trier.de/feed/new.rss',
      'https://dblp.uni-trier.de/feed/',
    ],
  },
])

// Record, volume and stream pages name the venue as `{type}/{venue}`, and a record page links no
// feed of it. A person page's exports, BibTeX, dblp XML, RIS, N-Triples, Turtle and RDF/XML, name
// the same person: on 2026-12-06 each answered 200 with the person's records, and `.json` 404.
// Any other page reads as the site. A mirror page names dblp.org as its canonical URL.
const pages = urlRows([
  {
    key: 'venue',
    main: 'https://dblp.org/rec/{type}/{venue}{/tail*}',
    aliases: ['https://dblp.uni-trier.de/rec/{type}/{venue}{/tail*}'],
  },
  {
    key: 'venue',
    main: 'https://dblp.org/db/{type}/{venue}{/tail*}',
    aliases: ['https://dblp.uni-trier.de/db/{type}/{venue}{/tail*}'],
  },
  {
    key: 'venue',
    main: 'https://dblp.org/streams/{type}/{venue}',
    aliases: ['https://dblp.uni-trier.de/streams/{type}/{venue}'],
  },
  {
    key: 'person',
    main: 'https://dblp.org/pid/{group}/{personId}.html',
    aliases: [
      'https://dblp.org/pid/{group}/{personId}',
      'https://dblp.org/pid/{group}/{personId}.bib',
      'https://dblp.org/pid/{group}/{personId}.xml',
      'https://dblp.org/pid/{group}/{personId}.ris',
      'https://dblp.org/pid/{group}/{personId}.nt',
      'https://dblp.org/pid/{group}/{personId}.ttl',
      'https://dblp.org/pid/{group}/{personId}.rdf',
      'https://dblp.uni-trier.de/pid/{group}/{personId}.html',
      'https://dblp.uni-trier.de/pid/{group}/{personId}',
      'https://dblp.uni-trier.de/pid/{group}/{personId}.bib',
      'https://dblp.uni-trier.de/pid/{group}/{personId}.xml',
      'https://dblp.uni-trier.de/pid/{group}/{personId}.ris',
      'https://dblp.uni-trier.de/pid/{group}/{personId}.nt',
      'https://dblp.uni-trier.de/pid/{group}/{personId}.ttl',
      'https://dblp.uni-trier.de/pid/{group}/{personId}.rdf',
    ],
  },
  { key: 'home', main: 'https://dblp.org{/tail*}', aliases: ['https://dblp.uni-trier.de{/tail*}'] },
])

export const dblp = definePlatform({
  hosts,
  feeds: defineFeedUrls('dblp', feeds, { checks }),
  pages: definePageUrls(pages, { checks }),
})
