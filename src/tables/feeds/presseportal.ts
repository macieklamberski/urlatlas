import { isString } from 'trousse'
import type { UrlValues } from 'urlmason'
import { defineFeedUrls, withFeedBuildHooks } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'
import { categoryRegex, hosts } from '../pages/presseportal.js'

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

const checks = {
  newsroomId: digitsRegex,
  officeId: digitsRegex,
  state: digitsRegex,
  service: digitsRegex,
  category: categoryRegex,
}

// `langid=1` is German and `langid=2` English, whatever language the path is in. Without one, the
// path decides. The `.rss` feeds hold the same releases with fewer fields.
const feeds = feedRows([
  {
    key: 'english-newsroom',
    main: '{scheme}://www.presseportal.de/en/rss/pm_{newsroomId}.rss2',
    aliases: [
      '{scheme}://www.presseportal.de/en/rss/pm_{newsroomId}.rss2?langid=2',
      '{scheme}://www.presseportal.de/rss/pm_{newsroomId}.rss2?langid=2',
    ],
  },
  {
    key: 'newsroom',
    main: '{scheme}://www.presseportal.de/rss/pm_{newsroomId}.rss2',
    aliases: [
      '{scheme}://www.presseportal.de/rss/pm_{newsroomId}.rss2?langid=1',
      '{scheme}://www.presseportal.de/en/rss/pm_{newsroomId}.rss2?langid=1',
      '{scheme}://www.presseportal.de/rss/pm_{newsroomId}.rss',
    ],
  },
  {
    key: 'office',
    main: '{scheme}://www.presseportal.de/rss/dienststelle_{officeId}.rss2',
    aliases: [
      '{scheme}://www.presseportal.de/rss/dienststelle_{officeId}.rss2?langid=1',
      '{scheme}://www.presseportal.de/rss/dst_{officeId}.rss2',
      '{scheme}://www.presseportal.de/rss/dienststelle_{officeId}.rss',
    ],
  },
  {
    key: 'english-topic',
    main: '{scheme}://www.presseportal.de/en/rss/st/{topic}.rss2',
    aliases: [
      '{scheme}://www.presseportal.de/en/rss/st/{topic}.rss2?langid=2',
      '{scheme}://www.presseportal.de/rss/st/{topic}.rss2?langid=2',
    ],
  },
  {
    key: 'topic',
    main: '{scheme}://www.presseportal.de/rss/st/{topic}.rss2',
    aliases: [
      '{scheme}://www.presseportal.de/rss/st/{topic}.rss2?langid=1',
      '{scheme}://www.presseportal.de/en/rss/st/{topic}.rss2?langid=1',
      '{scheme}://www.presseportal.de/rss/st/{topic}.rss',
    ],
  },
  {
    key: 'english-site',
    main: '{scheme}://www.presseportal.de/en/rss/presseportal.rss2',
    aliases: [
      '{scheme}://www.presseportal.de/en/rss/presseportal.rss2?langid=2',
      '{scheme}://www.presseportal.de/rss/presseportal.rss2?langid=2',
    ],
  },
  {
    key: 'site',
    main: '{scheme}://www.presseportal.de/rss/presseportal.rss2',
    aliases: [
      '{scheme}://www.presseportal.de/rss/presseportal.rss2?langid=1',
      '{scheme}://www.presseportal.de/en/rss/presseportal.rss2?langid=1',
      '{scheme}://www.presseportal.de/rss/presseportal.rss',
    ],
  },
  { key: 'police-region', main: '{scheme}://www.presseportal.de/rss/polizei/r/{region}.rss2' },
  { key: 'police-state', main: '{scheme}://www.presseportal.de/rss/polizei/laender/{state}.rss2' },
  { key: 'police-service', main: '{scheme}://www.presseportal.de/rss/polizei/typ/{service}.rss2' },
  { key: 'region', main: '{scheme}://www.presseportal.de/rss/r/{region}.rss2' },
  { key: 'police', main: '{scheme}://www.presseportal.de/rss/polizei.rss2' },
  {
    key: 'category',
    main: '{scheme}://www.presseportal.de/rss/{category}.rss2',
    aliases: ['{scheme}://www.presseportal.de/rss/{category}.rss2?langid=1'],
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

export const presseportal = withFeedBuildHooks(
  defineFeedUrls('presseportal', feeds, { hosts, checks }),
  { values: writeIds },
)
