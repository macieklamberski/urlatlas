import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['www.presseportal.de', 'www.presseportal.ch'] }

// A route word is a language code too, as `st` and `nr`, so only the languages of the sites count.
const languageRegex = /^(?:de|en|fr)$/
// The address of every feed has a file ending, and the name of a section has none.
const categoryRegex = /^[a-z]+(?:-[a-z]+)*$/

export const checks = {
  newsroomId: digitsRegex,
  officeId: digitsRegex,
  releaseId: digitsRegex,
  category: categoryRegex,
  language: languageRegex,
  langid: digitsRegex,
}

// The Swiss site writes the language in each path, the German one only for English. `langid` picks
// the language of the releases and leaves the page around them as it is. Only the German site has
// the reports of the police, whose feeds name a state or a kind of service by a number, so such a
// feed reads as the police page. A `regional` page lists the press releases and the police reports
// of a region, each of which has a feed of its own.
const pages = urlRows([
  {
    key: 'office',
    main: '{scheme}://www.presseportal.de/blaulicht/nr/{officeId}',
    aliases: [
      '{scheme}://www.presseportal.de/blaulicht/nr/{officeId}{/tail*}',
      '{scheme}://www.presseportal.de/rss/dienststelle_{officeId}.rss2',
      '{scheme}://www.presseportal.de/rss/dienststelle_{officeId}.rss',
      '{scheme}://www.presseportal.de/rss/dst_{officeId}.rss2',
      '{scheme}://www.presseportal.de/rss/dst_{officeId}.rss',
    ],
  },
  {
    key: 'office',
    main: '{scheme}://www.presseportal.de/blaulicht/pm/{officeId}/{releaseId}',
    aliases: ['{scheme}://www.presseportal.de/blaulicht/pm/{officeId}/{releaseId}{/tail*}'],
  },
  {
    key: 'police-region',
    main: '{scheme}://www.presseportal.de/blaulicht/r/{region}',
    aliases: [
      '{scheme}://www.presseportal.de/blaulicht/r/{region}{/tail*}',
      '{scheme}://www.presseportal.de/rss/polizei/r/{region}.rss2',
    ],
  },
  {
    key: 'police-state',
    main: '{scheme}://www.presseportal.de/blaulicht/l/{state}',
    aliases: [
      '{scheme}://www.presseportal.de/blaulicht/l/{state}{/tail*}',
      '{scheme}://www.presseportal.de/blaulicht/d/{service}/l/{state}{/tail*}',
    ],
  },
  {
    key: 'police-service',
    main: '{scheme}://www.presseportal.de/blaulicht/d/{service}',
    aliases: ['{scheme}://www.presseportal.de/blaulicht/d/{service}{/tail*}'],
  },
  {
    key: 'police',
    main: '{scheme}://www.presseportal.de/blaulicht/',
    aliases: [
      '{scheme}://www.presseportal.de/rss/polizei.rss2',
      '{scheme}://www.presseportal.de/rss/polizei.rss',
      '{scheme}://www.presseportal.de/rss/polizei/laender/{state}.rss2',
      '{scheme}://www.presseportal.de/rss/polizei/typ/{service}.rss2',
    ],
  },
  {
    key: 'newsroom',
    main: '{scheme}://{host}/{language}/nr/{newsroomId}{?langid}',
    aliases: [
      '{scheme}://{host}/{language}/nr/{newsroomId}{/tail*}{?langid}',
      '{scheme}://{host}/{language}/rss/pm_{newsroomId}.rss2{?langid}',
      '{scheme}://{host}/{language}/rss/pm_{newsroomId}.rss{?langid}',
      '{scheme}://{host}/{language}/rss/pressemappe_{newsroomId}.rss2{?langid}',
    ],
  },
  {
    key: 'newsroom',
    main: '{scheme}://{host}/{language}/pm/{newsroomId}/{releaseId}',
    aliases: ['{scheme}://{host}/{language}/pm/{newsroomId}/{releaseId}{/tail*}'],
  },
  {
    key: 'newsroom',
    main: '{scheme}://{host}/nr/{newsroomId}{?langid}',
    aliases: [
      '{scheme}://{host}/nr/{newsroomId}{/tail*}{?langid}',
      '{scheme}://{host}/rss/pm_{newsroomId}.rss2{?langid}',
      '{scheme}://{host}/rss/pm_{newsroomId}.rss{?langid}',
      '{scheme}://{host}/rss/pressemappe_{newsroomId}.rss2{?langid}',
    ],
  },
  {
    key: 'newsroom',
    main: '{scheme}://{host}/pm/{newsroomId}/{releaseId}',
    aliases: ['{scheme}://{host}/pm/{newsroomId}/{releaseId}{/tail*}'],
  },
  {
    key: 'topic',
    main: '{scheme}://{host}/{language}/st/{topic}{?langid}',
    aliases: [
      '{scheme}://{host}/{language}/st/{topic}{/tail*}{?langid}',
      '{scheme}://{host}/{language}/rss/st/{topic}.rss2{?langid}',
      '{scheme}://{host}/{language}/rss/st/{topic}.rss{?langid}',
    ],
  },
  {
    key: 'topic',
    main: '{scheme}://{host}/st/{topic}{?langid}',
    aliases: [
      '{scheme}://{host}/st/{topic}{/tail*}{?langid}',
      '{scheme}://{host}/rss/st/{topic}.rss2{?langid}',
      '{scheme}://{host}/rss/st/{topic}.rss{?langid}',
    ],
  },
  {
    key: 'region',
    main: '{scheme}://{host}/{language}/r/{region}{?langid}',
    aliases: [
      '{scheme}://{host}/{language}/r/{region}{/tail*}{?langid}',
      '{scheme}://{host}/{language}/rss/r/{region}.rss2{?langid}',
      '{scheme}://{host}/{language}/rss/r/{region}.rss{?langid}',
    ],
  },
  {
    key: 'region',
    main: '{scheme}://{host}/r/{region}{?langid}',
    aliases: [
      '{scheme}://{host}/r/{region}{/tail*}{?langid}',
      '{scheme}://{host}/rss/r/{region}.rss2{?langid}',
      '{scheme}://{host}/rss/r/{region}.rss{?langid}',
    ],
  },
  {
    key: 'regional',
    main: '{scheme}://{host}/{language}/regional/{region}{?langid}',
    aliases: ['{scheme}://{host}/{language}/regional/{region}{/tail*}{?langid}'],
  },
  {
    key: 'regional',
    main: '{scheme}://{host}/regional/{region}{?langid}',
    aliases: ['{scheme}://{host}/regional/{region}{/tail*}{?langid}'],
  },
  {
    key: 'site',
    main: '{scheme}://{host}/{language}/{?langid}',
    aliases: [
      '{scheme}://{host}/{language}/pressemitteilungen{/tail*}{?langid}',
      '{scheme}://{host}/{language}/medienmitteilungen{/tail*}{?langid}',
      '{scheme}://{host}/{language}/communiques{/tail*}{?langid}',
      '{scheme}://{host}/{language}/rss/presseportal.rss2{?langid}',
      '{scheme}://{host}/{language}/rss/presseportal.rss{?langid}',
    ],
  },
  {
    key: 'site',
    main: '{scheme}://{host}/{?langid}',
    aliases: [
      '{scheme}://{host}/pressemitteilungen{/tail*}{?langid}',
      '{scheme}://{host}/rss/presseportal.rss2{?langid}',
      '{scheme}://{host}/rss/presseportal.rss{?langid}',
    ],
  },
  {
    key: 'category',
    main: '{scheme}://{host}/{language}/t/{category}{?langid}',
    aliases: [
      '{scheme}://{host}/{language}/t/{category}{/tail*}{?langid}',
      '{scheme}://{host}/{language}/rss/{category}.rss2{?langid}',
      '{scheme}://{host}/{language}/rss/{category}.rss{?langid}',
    ],
  },
  {
    key: 'category',
    main: '{scheme}://{host}/t/{category}{?langid}',
    aliases: [
      '{scheme}://{host}/t/{category}{/tail*}{?langid}',
      '{scheme}://{host}/rss/{category}.rss2{?langid}',
      '{scheme}://{host}/rss/{category}.rss{?langid}',
    ],
  },
])

export const presseportal = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})
