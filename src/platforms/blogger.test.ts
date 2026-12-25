import { describe, expect, it } from 'bun:test'
import { getMainSiteUrl } from '../utils/feeds.js'
import { blogger } from './blogger.js'

describe('blogger', () => {
  describe('getMainSiteUrl', () => {
    it('should write a page of the site on its main host', () => {
      const value = 'http://blogger.com/about'
      const expected = 'http://www.blogger.com/about'

      expect(getMainSiteUrl(value, [blogger])).toBe(expected)
    })
  })
})
