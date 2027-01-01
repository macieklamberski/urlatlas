import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['www.presseportal.de', 'presseportal.de'] }

// The sections of the site with a feed. An unknown one answers with the feed of the whole site.
export const categoryRegex =
  /^(?:auto-verkehr|bau-immobilien|bild|fashion-beauty|finanzen|gesundheit-medizin|handel|medien-kultur|netzwelt|panorama|people|politik|presseschau|soziales|sport|tourismus-urlaub|umwelt|wirtschaft|wissen-bildung)$/

const checks = {
  newsroomId: digitsRegex,
  officeId: digitsRegex,
  releaseId: digitsRegex,
  category: categoryRegex,
}

// A feed of a state or of a kind of service names it by a number, so it reads as the police page,
// and a category has no page of its own. A newsroom that writes in one language only links that
// language from its page in the other one, with `langid`.
const pages = urlRows([
  {
    key: 'office',
    main: '{scheme}://www.presseportal.de/blaulicht/nr/{officeId}',
    aliases: [
      '{scheme}://www.presseportal.de/blaulicht/nr/{officeId}{/tail*}',
      '{scheme}://www.presseportal.de/rss/dienststelle_{officeId}.rss2',
      '{scheme}://www.presseportal.de/rss/dienststelle_{officeId}.rss',
      '{scheme}://www.presseportal.de/rss/dst_{officeId}.rss2',
    ],
  },
  { key: 'office', main: '{scheme}://www.presseportal.de/blaulicht/pm/{officeId}/{releaseId}' },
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
      '{scheme}://www.presseportal.de/rss/polizei/laender/{state}.rss2',
      '{scheme}://www.presseportal.de/rss/polizei/typ/{service}.rss2',
    ],
  },
  {
    key: 'newsroom',
    main: '{scheme}://www.presseportal.de/nr/{newsroomId}',
    aliases: [
      '{scheme}://www.presseportal.de/nr/{newsroomId}{/tail*}',
      '{scheme}://www.presseportal.de/en/nr/{newsroomId}?langid=1',
      '{scheme}://www.presseportal.de/rss/pm_{newsroomId}.rss2?langid=1',
      '{scheme}://www.presseportal.de/en/rss/pm_{newsroomId}.rss2?langid=1',
      '{scheme}://www.presseportal.de/rss/pm_{newsroomId}.rss',
    ],
  },
  { key: 'newsroom', main: '{scheme}://www.presseportal.de/pm/{newsroomId}/{releaseId}' },
  {
    key: 'english-newsroom',
    main: '{scheme}://www.presseportal.de/en/nr/{newsroomId}',
    aliases: [
      '{scheme}://www.presseportal.de/en/nr/{newsroomId}{/tail*}',
      '{scheme}://www.presseportal.de/en/rss/pm_{newsroomId}.rss2',
      '{scheme}://www.presseportal.de/rss/pm_{newsroomId}.rss2?langid=2',
    ],
  },
  {
    key: 'newsroom',
    main: '{scheme}://www.presseportal.de/nr/{newsroomId}',
    aliases: ['{scheme}://www.presseportal.de/rss/pm_{newsroomId}.rss2'],
  },
  {
    key: 'english-newsroom',
    main: '{scheme}://www.presseportal.de/en/pm/{newsroomId}/{releaseId}',
  },
  {
    key: 'topic',
    main: '{scheme}://www.presseportal.de/st/{topic}',
    aliases: [
      '{scheme}://www.presseportal.de/st/{topic}{/tail*}',
      '{scheme}://www.presseportal.de/rss/st/{topic}.rss2?langid=1',
      '{scheme}://www.presseportal.de/en/rss/st/{topic}.rss2?langid=1',
      '{scheme}://www.presseportal.de/rss/st/{topic}.rss',
    ],
  },
  {
    key: 'english-topic',
    main: '{scheme}://www.presseportal.de/en/st/{topic}',
    aliases: [
      '{scheme}://www.presseportal.de/en/st/{topic}{/tail*}',
      '{scheme}://www.presseportal.de/en/rss/st/{topic}.rss2',
      '{scheme}://www.presseportal.de/rss/st/{topic}.rss2?langid=2',
    ],
  },
  {
    key: 'topic',
    main: '{scheme}://www.presseportal.de/st/{topic}',
    aliases: ['{scheme}://www.presseportal.de/rss/st/{topic}.rss2'],
  },
  {
    key: 'region',
    main: '{scheme}://www.presseportal.de/r/{region}',
    aliases: [
      '{scheme}://www.presseportal.de/r/{region}{/tail*}',
      '{scheme}://www.presseportal.de/rss/r/{region}.rss2',
    ],
  },
  {
    key: 'site',
    main: '{scheme}://www.presseportal.de',
    aliases: ['{scheme}://www.presseportal.de/en/rss/presseportal.rss2?langid=1'],
  },
  {
    key: 'english-site',
    main: '{scheme}://www.presseportal.de/en/',
    aliases: [
      '{scheme}://www.presseportal.de/en/rss/presseportal.rss2',
      '{scheme}://www.presseportal.de/rss/presseportal.rss2?langid=2',
    ],
  },
  {
    key: 'site',
    main: '{scheme}://www.presseportal.de',
    aliases: [
      '{scheme}://www.presseportal.de/rss/presseportal.rss2',
      '{scheme}://www.presseportal.de/rss/presseportal.rss2?langid=1',
      '{scheme}://www.presseportal.de/rss/presseportal.rss',
      '{scheme}://www.presseportal.de/rss/{category}.rss2',
    ],
  },
])

export const presseportal = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})
