import { describe, expect, it } from 'bun:test'
import { atypon } from './atypon.js'

describe('atypon', () => {
  describe('hosts', () => {
    it('should list the journal hosts', () => {
      const expected = {
        exact: [
          'ascelibrary.org',
          'dl.acm.org',
          'epubs.siam.org',
          'journals.sagepub.com',
          'onlinelibrary.wiley.com',
          'pubsonline.informs.org',
          'www.healthaffairs.org',
          'www.journals.uchicago.edu',
          'www.liebertpub.com',
          'www.nejm.org',
          'www.science.org',
          'www.tandfonline.com',
        ],
      }

      expect(atypon.hosts).toEqual(expected)
    })
  })
})
