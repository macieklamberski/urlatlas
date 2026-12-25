import { describe, expect, it } from 'bun:test'
import type { FeedSpellings } from '../types.js'
import { tender } from './tender.js'

describe('tender', () => {
  describe('getFeedUrl', () => {
    it('should build the feed of the discussion a page names', () => {
      const value = 'https://alice.tenderapp.com/discussions/questions/123-caf%C3%A9'
      const page = tender.pages.readUrl(value)
      const expected =
        'https://alice.tenderapp.com/discussions/questions/123-caf%C3%A9.atom?discussion_id=123-caf%C3%A9'

      expect(tender.feeds.getFeedUrl('discussion', { values: page?.values ?? {} })).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the root and /help spellings of the discussions feed of a /help page', () => {
      const value = 'https://support.example.com/help/kb'
      const expected: FeedSpellings = {
        uri: [
          'https://support.example.com/discussions.atom',
          'https://support.example.com/help/discussions.atom',
        ],
        hint: { key: 'tender:discussions' },
      }
      const page = tender.pages.readUrl(value, { isAnyHost: true })
      const spellings = tender.feeds.getFeedSpellings('discussions', { values: page?.values })

      expect(spellings).toEqual(expected)
    })
  })
})
