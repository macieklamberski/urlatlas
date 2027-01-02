import { describe, expect, it } from 'bun:test'
import { presseportal } from './presseportal.js'

type FeedKey = Parameters<typeof presseportal.feeds.getFeedUrl>[0]

// The address of a police page has a name, and the address of its feed a number.
const policeCases: Array<[string, FeedKey, string]> = [
  [
    'https://www.presseportal.de/blaulicht/l/baden-wuerttemberg',
    'police-state',
    'https://www.presseportal.de/rss/polizei/laender/1.rss2',
  ],
  [
    'https://www.presseportal.de/blaulicht/l/bayern',
    'police-state',
    'https://www.presseportal.de/rss/polizei/laender/2.rss2',
  ],
  [
    'https://www.presseportal.de/blaulicht/l/berlin-brandenburg',
    'police-state',
    'https://www.presseportal.de/rss/polizei/laender/3.rss2',
  ],
  [
    'https://www.presseportal.de/blaulicht/l/bremen',
    'police-state',
    'https://www.presseportal.de/rss/polizei/laender/4.rss2',
  ],
  [
    'https://www.presseportal.de/blaulicht/l/hamburg',
    'police-state',
    'https://www.presseportal.de/rss/polizei/laender/5.rss2',
  ],
  [
    'https://www.presseportal.de/blaulicht/l/hessen',
    'police-state',
    'https://www.presseportal.de/rss/polizei/laender/6.rss2',
  ],
  [
    'https://www.presseportal.de/blaulicht/l/mecklenburg-vorpommern',
    'police-state',
    'https://www.presseportal.de/rss/polizei/laender/7.rss2',
  ],
  [
    'https://www.presseportal.de/blaulicht/l/niedersachsen',
    'police-state',
    'https://www.presseportal.de/rss/polizei/laender/8.rss2',
  ],
  [
    'https://www.presseportal.de/blaulicht/l/nordrhein-westfalen',
    'police-state',
    'https://www.presseportal.de/rss/polizei/laender/9.rss2',
  ],
  [
    'https://www.presseportal.de/blaulicht/l/rheinland-pfalz',
    'police-state',
    'https://www.presseportal.de/rss/polizei/laender/10.rss2',
  ],
  [
    'https://www.presseportal.de/blaulicht/l/saarland',
    'police-state',
    'https://www.presseportal.de/rss/polizei/laender/13.rss2',
  ],
  [
    'https://www.presseportal.de/blaulicht/l/sachsen',
    'police-state',
    'https://www.presseportal.de/rss/polizei/laender/14.rss2',
  ],
  [
    'https://www.presseportal.de/blaulicht/l/sachsen-anhalt',
    'police-state',
    'https://www.presseportal.de/rss/polizei/laender/16.rss2',
  ],
  [
    'https://www.presseportal.de/blaulicht/l/schleswig-holstein',
    'police-state',
    'https://www.presseportal.de/rss/polizei/laender/11.rss2',
  ],
  [
    'https://www.presseportal.de/blaulicht/l/thueringen',
    'police-state',
    'https://www.presseportal.de/rss/polizei/laender/15.rss2',
  ],
  [
    'https://www.presseportal.de/blaulicht/d/bundesbehoerden',
    'police-service',
    'https://www.presseportal.de/rss/polizei/typ/1.rss2',
  ],
  [
    'https://www.presseportal.de/blaulicht/d/bundespolizei',
    'police-service',
    'https://www.presseportal.de/rss/polizei/typ/2.rss2',
  ],
  [
    'https://www.presseportal.de/blaulicht/d/feuerwehr',
    'police-service',
    'https://www.presseportal.de/rss/polizei/typ/3.rss2',
  ],
  [
    'https://www.presseportal.de/blaulicht/d/polizei',
    'police-service',
    'https://www.presseportal.de/rss/polizei/typ/4.rss2',
  ],
  [
    'https://www.presseportal.de/blaulicht/d/staatsanwaltschaft',
    'police-service',
    'https://www.presseportal.de/rss/polizei/typ/5.rss2',
  ],
  [
    'https://www.presseportal.de/blaulicht/d/zoll',
    'police-service',
    'https://www.presseportal.de/rss/polizei/typ/6.rss2',
  ],
  [
    'https://www.presseportal.de/blaulicht/d/thw',
    'police-service',
    'https://www.presseportal.de/rss/polizei/typ/7.rss2',
  ],
]

// A `regional` page has two feeds, and a Swiss page can leave out the language its feed needs.
const regionCases: Array<[string, FeedKey, string]> = [
  [
    'https://www.presseportal.de/regional/Husby',
    'region',
    'https://www.presseportal.de/rss/r/Husby.rss2',
  ],
  [
    'https://www.presseportal.de/regional/Husby',
    'police-region',
    'https://www.presseportal.de/rss/polizei/r/Husby.rss2',
  ],
  [
    'https://www.presseportal.ch/de/regional/Bern',
    'region',
    'https://www.presseportal.ch/de/rss/r/Bern.rss2',
  ],
  [
    'https://www.presseportal.ch/r/Bern',
    'region',
    'https://www.presseportal.ch/de/rss/r/Bern.rss2',
  ],
  [
    'https://www.presseportal.de/r/K%F6ln',
    'region',
    'https://www.presseportal.de/rss/r/K%F6ln.rss2',
  ], // Latin-1 escape
]

const getFeedUrl = (pageUrl: string, key: FeedKey): string | undefined => {
  const page = presseportal.pages.readUrl(pageUrl)

  return presseportal.feeds.getFeedUrl(key, { values: page?.values, rawValues: page?.rawValues })
}

describe('presseportal', () => {
  describe('getFeedUrl', () => {
    it.each(policeCases)('should turn %s into its %s feed', (value, key, expected) => {
      expect(getFeedUrl(value, key)).toBe(expected)
    })

    it.each(regionCases)('should turn %s into its %s feed', (value, key, expected) => {
      expect(getFeedUrl(value, key)).toBe(expected)
    })
  })
})
