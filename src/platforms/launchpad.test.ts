import { describe, expect, it } from 'bun:test'
import { launchpad } from './launchpad.js'

describe('launchpad', () => {
  describe('hosts', () => {
    it('should list the main, Bugs and Code hosts', () => {
      const expected = { exact: ['launchpad.net', 'bugs.launchpad.net', 'code.launchpad.net'] }

      expect(launchpad.hosts).toEqual(expected)
    })
  })
})
