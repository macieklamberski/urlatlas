import { describe, expect, it } from 'bun:test'
import { nebula } from './nebula.js'

describe('nebula', () => {
  it('should build the content API URL of a channel with its pointer', () => {
    const value = { slug: 'realengineering' }
    const expected = 'https://content.api.nebula.app/content/realengineering/'

    expect(nebula.buildUrl('channel', value)).toEqual(expected)
  })
})
