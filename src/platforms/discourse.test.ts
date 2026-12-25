import { describe, expect, it } from 'bun:test'
import { discourse } from './discourse.js'

describe('discourse', () => {
  describe('getFeedUrl', () => {
    it.each(discourse.values.period)(
      'should build the top feed of the listed period %s',
      (period) => {
        const value = {
          scheme: 'https',
          host: 'example.com',
          period,
        }

        expect(discourse.feeds.getFeedUrl('top', { values: value })).toBeDefined()
      },
    )
  })
})
