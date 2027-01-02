import { isString } from 'trousse'
import type { UrlValues } from 'urlmason'
import { defineFeedUrls, withFeedBuildHooks } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'
import { hosts, checks as pageChecks } from '../pages/presseportal.js'

// The number each state's feed is named by, under the name its page has.
const stateIds: Record<string, string> = {
  'baden-wuerttemberg': '1',
  bayern: '2',
  'berlin-brandenburg': '3',
  bremen: '4',
  hamburg: '5',
  hessen: '6',
  'mecklenburg-vorpommern': '7',
  niedersachsen: '8',
  'nordrhein-westfalen': '9',
  'rheinland-pfalz': '10',
  saarland: '13',
  sachsen: '14',
  'sachsen-anhalt': '16',
  'schleswig-holstein': '11',
  thueringen: '15',
}

// The same for each kind of service, as the police or the fire brigades.
const serviceIds: Record<string, string> = {
  bundesbehoerden: '1',
  bundespolizei: '2',
  feuerwehr: '3',
  polizei: '4',
  staatsanwaltschaft: '5',
  zoll: '6',
  thw: '7',
}

// The `langid` of the language a path is in. A path that names no language is German.
const languageIds: Record<string, string> = { en: '2', fr: '3' }
const germanId = '1'

const checks = { ...pageChecks, state: digitsRegex, service: digitsRegex }

// `langid` picks the language of the releases, and without one the path does. The links inside stay
// in the language of the path, so a path and a `langid` that differ make a feed of their own. The
// `.rss` feeds hold the same releases with fewer fields.
const feeds = feedRows([
  {
    key: 'newsroom',
    main: '{scheme}://{host}/{language}/rss/pm_{newsroomId}.rss2{?langid}',
    aliases: [
      '{scheme}://{host}/{language}/rss/pm_{newsroomId}.rss{?langid}',
      '{scheme}://{host}/{language}/rss/pressemappe_{newsroomId}.rss2{?langid}',
    ],
  },
  {
    key: 'newsroom',
    main: '{scheme}://{host}/rss/pm_{newsroomId}.rss2{?langid}',
    aliases: [
      '{scheme}://{host}/rss/pm_{newsroomId}.rss{?langid}',
      '{scheme}://{host}/rss/pressemappe_{newsroomId}.rss2{?langid}',
    ],
  },
  {
    key: 'office',
    main: '{scheme}://www.presseportal.de/rss/dienststelle_{officeId}.rss2{?langid}',
    aliases: [
      '{scheme}://www.presseportal.de/rss/dst_{officeId}.rss2{?langid}',
      '{scheme}://www.presseportal.de/rss/dienststelle_{officeId}.rss{?langid}',
      '{scheme}://www.presseportal.de/rss/dst_{officeId}.rss{?langid}',
    ],
  },
  {
    key: 'topic',
    main: '{scheme}://{host}/{language}/rss/st/{topic}.rss2{?langid}',
    aliases: ['{scheme}://{host}/{language}/rss/st/{topic}.rss{?langid}'],
  },
  {
    key: 'topic',
    main: '{scheme}://{host}/rss/st/{topic}.rss2{?langid}',
    aliases: ['{scheme}://{host}/rss/st/{topic}.rss{?langid}'],
  },
  {
    key: 'region',
    main: '{scheme}://{host}/{language}/rss/r/{region}.rss2{?langid}',
    aliases: ['{scheme}://{host}/{language}/rss/r/{region}.rss{?langid}'],
  },
  {
    key: 'region',
    main: '{scheme}://{host}/rss/r/{region}.rss2{?langid}',
    aliases: ['{scheme}://{host}/rss/r/{region}.rss{?langid}'],
  },
  {
    key: 'site',
    main: '{scheme}://{host}/{language}/rss/presseportal.rss2{?langid}',
    aliases: ['{scheme}://{host}/{language}/rss/presseportal.rss{?langid}'],
  },
  {
    key: 'site',
    main: '{scheme}://{host}/rss/presseportal.rss2{?langid}',
    aliases: ['{scheme}://{host}/rss/presseportal.rss{?langid}'],
  },
  {
    key: 'police-region',
    main: '{scheme}://www.presseportal.de/rss/polizei/r/{region}.rss2{?langid}',
  },
  {
    key: 'police-state',
    main: '{scheme}://www.presseportal.de/rss/polizei/laender/{state}.rss2{?langid}',
  },
  {
    key: 'police-service',
    main: '{scheme}://www.presseportal.de/rss/polizei/typ/{service}.rss2{?langid}',
  },
  {
    key: 'police',
    main: '{scheme}://www.presseportal.de/rss/polizei.rss2{?langid}',
    aliases: ['{scheme}://www.presseportal.de/rss/polizei.rss{?langid}'],
  },
  {
    key: 'category',
    main: '{scheme}://{host}/{language}/rss/{category}.rss2{?langid}',
    aliases: ['{scheme}://{host}/{language}/rss/{category}.rss{?langid}'],
  },
  {
    key: 'category',
    main: '{scheme}://{host}/rss/{category}.rss2{?langid}',
    aliases: ['{scheme}://{host}/rss/{category}.rss{?langid}'],
  },
])

const getId = (ids: Record<string, string>, name: UrlValues[string]): UrlValues[string] => {
  return isString(name) && Object.hasOwn(ids, name) ? ids[name] : name
}

const writeIds = (values: UrlValues): UrlValues => {
  return {
    ...values,
    state: getId(stateIds, values.state),
    service: getId(serviceIds, values.service),
  }
}

// A `langid` that names the language of its own path changes nothing, so it is dropped. The bare
// host redirects to the `www` one. The Swiss site answers 404 to most feeds without a language in
// the path, and gives the others in German.
const respellUrl = (url: string): string => {
  const wwwUrl = url
    .replace('://presseportal.', '://www.presseportal.')
    .replace('://www.presseportal.ch/rss/', '://www.presseportal.ch/de/rss/')
  const [address, languageId] = wwwUrl.split('?langid=')
  const [, , , language] = address.split('/')

  return languageId === (languageIds[language] ?? germanId) ? address : wwwUrl
}

export const presseportal = withFeedBuildHooks(
  defineFeedUrls('presseportal', feeds, {
    hosts,
    checks,
    defaults: { host: 'www.presseportal.de' },
    lenient: { trailingSlash: true },
  }),
  { values: writeIds, url: respellUrl },
)
