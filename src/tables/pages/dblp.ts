import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

export const hosts = { exact: ['dblp.org', 'dblp.uni-trier.de'] }

// A venue type is a conference or a journal. A series page links a stream feed that answers 404.
const venueTypeRegex = /^(?:conf|journals)$/

// A venue or person segment with a dot in it is a file, as `index.html` on a type index, which
// names no venue.
export const checks = { type: venueTypeRegex, venue: dotlessRegex, personId: dotlessRegex }

// Record, volume and stream pages name the venue as `{type}/{venue}`, and a record page links no
// feed of it. A person page's exports, BibTeX, dblp XML, RIS, N-Triples, Turtle and RDF/XML, name
// the same person: on 2026-12-06 each answered 200 with the person's records, and `.json` 404.
// Any other page reads as the site.
const pages = urlRows([
  {
    key: 'venue',
    main: '{scheme}://dblp.org/rec/{type}/{venue}{/tail*}',
    aliases: ['{scheme}://{host}/rec/{type}/{venue}{/tail*}'],
  },
  {
    key: 'venue',
    main: '{scheme}://dblp.org/db/{type}/{venue}{/tail*}',
    aliases: ['{scheme}://{host}/db/{type}/{venue}{/tail*}'],
  },
  {
    key: 'venue',
    main: '{scheme}://dblp.org/streams/{type}/{venue}',
    aliases: ['{scheme}://{host}/streams/{type}/{venue}'],
  },
  {
    key: 'person',
    main: '{scheme}://dblp.org/pid/{group}/{personId}.html',
    aliases: [
      '{scheme}://{host}/pid/{group}/{personId}.html',
      '{scheme}://{host}/pid/{group}/{personId}',
      '{scheme}://{host}/pid/{group}/{personId}.bib',
      '{scheme}://{host}/pid/{group}/{personId}.xml',
      '{scheme}://{host}/pid/{group}/{personId}.ris',
      '{scheme}://{host}/pid/{group}/{personId}.nt',
      '{scheme}://{host}/pid/{group}/{personId}.ttl',
      '{scheme}://{host}/pid/{group}/{personId}.rdf',
    ],
  },
  { key: 'home', main: '{scheme}://dblp.org{/tail*}', aliases: ['{scheme}://{host}{/tail*}'] },
])

export const dblp = definePageUrls(pages, { hosts, checks })
