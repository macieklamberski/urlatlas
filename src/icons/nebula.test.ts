import { describe, expect, it } from 'bun:test'
import { nebula } from './nebula.js'

describe('nebula', () => {
  it('should build the content API URL of a channel with its pointer', () => {
    const value = { slug: 'realengineering' }
    const expected = 'https://content.api.nebula.app/content/realengineering/'

    expect(nebula.buildUrl('channel', value)).toEqual(expected)
  })

  it('should build the image of the owner of a videos feed', () => {
    const value = { slug: 'realengineering' }
    const expected = 'https://content.api.nebula.app/content/realengineering/'

    expect(nebula.buildUrl('videos', value)).toBe(expected)
  })

  it('should build the image of the owner of a videos-plus feed', () => {
    const value = { slug: 'realengineering' }
    const expected = 'https://content.api.nebula.app/content/realengineering/'

    expect(nebula.buildUrl('videos-plus', value)).toBe(expected)
  })
})
