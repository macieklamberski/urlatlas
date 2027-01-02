import { isString } from 'trousse'
import type { UrlValues } from 'urlmason'
import { defineFeedUrls, withFeedBuildHooks } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/nber.js'

// The code each program's feed is named by, under the name its page has.
const programCodes: Record<string, string> = {
  'asset-pricing': 'ap',
  'children-and-families': 'ch',
  'corporate-finance': 'cf',
  'development-american-economy': 'dae',
  'development-economics': 'dev',
  'economic-fluctuations-and-growth': 'efg',
  'economics-aging': 'ag',
  'economics-education': 'ed',
  'economics-health': 'eh',
  'environment-and-energy-economics': 'eee',
  'industrial-organization': 'io',
  'international-finance-and-macroeconomics': 'ifm',
  'international-trade-and-investment': 'iti',
  'labor-studies': 'ls',
  'law-and-economics': 'le',
  'monetary-economics': 'me',
  'political-economy': 'pol',
  'productivity-innovation-and-entrepreneurship': 'pr',
  'public-economics': 'pe',
}

const programCodeRegex = /^[a-z]{2,3}$/

const feeds = feedRows([
  {
    key: 'papers',
    main: '{scheme}://back.nber.org/rss/new.xml',
    aliases: ['{scheme}://www.nber.org/rss/new.xml'],
  },
  {
    key: 'program',
    main: '{scheme}://back.nber.org/rss/new{program}.xml',
    aliases: ['{scheme}://www.nber.org/rss/new{program}.xml'],
  },
])

const writeProgramCode = (values: UrlValues): UrlValues => {
  const { program } = values

  if (!isString(program) || !Object.hasOwn(programCodes, program)) {
    return values
  }

  return { ...values, program: programCodes[program] }
}

export const nber = withFeedBuildHooks(
  defineFeedUrls('nber', feeds, { hosts, checks: { program: programCodeRegex } }),
  { values: writeProgramCode },
)
