import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['dblp.org'] }

// A venue type is a conference or a journal. A series page links a stream feed that answers 404.
const venueTypeRegex = /^(?:conf|journals)$/

// A venue or person segment with a dot in it is a file, as `index.html` on a type index, which
// names no venue.
const checks = { type: venueTypeRegex, venue: dotlessRegex, personId: dotlessRegex }

const feeds = feedRows([
  { key: 'venue', main: 'https://dblp.org/feed/streams/{type}/{venue}.rss' },
  { key: 'person', main: 'https://dblp.org/pid/{group}/{personId}.rss' },
  // The new issues and volumes of every venue. `/feed/` serves the same bytes.
  { key: 'updates', main: 'https://dblp.org/feed/new.rss', aliases: ['https://dblp.org/feed/'] },
])

// Record, volume and stream pages name the venue as `{type}/{venue}`, and a record page links no
// feed of it. A person page's exports, BibTeX, dblp XML, RIS, N-Triples, Turtle and RDF/XML, name
// the same person: on 2026-12-06 each answered 200 with the person's records, and `.json` 404.
// Any other page reads as the site.
const pages = urlRows([
  { key: 'venue', main: 'https://dblp.org/rec/{type}/{venue}{/tail*}' },
  { key: 'venue', main: 'https://dblp.org/db/{type}/{venue}{/tail*}' },
  { key: 'venue', main: 'https://dblp.org/streams/{type}/{venue}' },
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
    ],
  },
  { key: 'home', main: 'https://dblp.org{/tail*}' },
])

export const dblp = definePlatform({
  hosts,
  feeds: defineFeedUrls('dblp', feeds, { checks }),
  pages: definePageUrls(pages, { checks }),
})
