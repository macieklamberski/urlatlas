import { describe, expect, it } from 'bun:test'
import { habr } from './habr.js'

describe('habr', () => {
  describe('hosts', () => {
    it('should list habr.com with and without www', () => {
      const expected = { exact: ['habr.com', 'www.habr.com'] }

      expect(habr.hosts).toEqual(expected)
    })
  })
})
