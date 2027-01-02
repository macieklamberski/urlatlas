import { describe, expect, it } from 'bun:test'
import { nordicNewsrooms } from './nordicNewsrooms.js'

const newsroomFeedCases: Array<[page: string, feed: string]> = [
  [
    'https://www.sttinfo.fi/uutishuone/1624',
    'https://www.sttinfo.fi/rss/releases/latest?publisherId=1624',
  ],
  [
    'https://kommunikasjon.ntb.no/presserom/17848594',
    'https://kommunikasjon.ntb.no/rss/releases/latest?publisherId=17848594',
  ],
  [
    'https://via.ritzau.dk/nyhedsrum/90363',
    'https://via.ritzau.dk/rss/releases/latest?publisherId=90363',
  ],
  [
    'https://via.tt.se/pressrum/3237313',
    'https://via.tt.se/rss/releases/latest?publisherId=3237313',
  ],
  [
    'https://www.sttinfo.fi/rss/releases/latest?lang=sv&publisherId=69817382',
    'https://www.sttinfo.fi/rss/releases/latest?publisherId=69817382&lang=sv',
  ],
]

const newsroomPageCases: Array<[site: string, page: string]> = [
  ['https://www.sttinfo.fi/', 'https://www.sttinfo.fi/uutishuone/1624'],
  ['https://kommunikasjon.ntb.no/', 'https://kommunikasjon.ntb.no/presserom/1624'],
  ['https://via.ritzau.dk/', 'https://via.ritzau.dk/nyhedsrum/1624'],
  ['https://via.tt.se/', 'https://via.tt.se/pressrum/1624'],
]

describe('nordicNewsrooms', () => {
  it.each(newsroomFeedCases)(
    'should build from the values of %s the feed %s',
    (value, expected) => {
      const page = nordicNewsrooms.pages.readUrl(value)

      expect(nordicNewsrooms.feeds.getFeedUrl('publisher-releases', { values: page?.values })).toBe(
        expected,
      )
    },
  )

  it.each(newsroomPageCases)('should build on %s the newsroom %s', (value, expected) => {
    const site = nordicNewsrooms.pages.forSite(value)

    expect(site?.buildUrl('newsroom', { publisherId: '1624' })).toBe(expected)
  })
})
