import { describe, expect, it } from 'bun:test'
import type { FaviconEntry } from '../../types.js'
import { nebula } from './nebula.js'

describe('nebula', () => {
  it('should build the content API URL of a channel with its pointer', () => {
    const value = { slug: 'realengineering' }
    const expected: FaviconEntry = {
      uri: 'https://content.api.nebula.app/content/realengineering/',
      key: 'api',
      pointers: ['/images/avatar/src'],
    }

    expect(nebula.getFaviconEntry('api', { values: value })).toEqual(expected)
  })
})
