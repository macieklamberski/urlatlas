import { describe, expect, it } from 'bun:test'
import { sourcehut } from './sourcehut.js'

describe('sourcehut', () => {
  describe('hosts', () => {
    it('should list the git, main and tracker hosts', () => {
      const expected = { exact: ['git.sr.ht', 'sr.ht', 'todo.sr.ht'] }

      expect(sourcehut.hosts).toEqual(expected)
    })
  })
})
