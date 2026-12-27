import { describe, expect, it } from 'bun:test'
import { vimeo } from './vimeo.js'

describe('vimeo', () => {
  it('should build the API URL of a user', () => {
    const value = { username: 'staff' }
    const expected = 'https://vimeo.com/api/v2/staff/info.json'

    expect(vimeo.buildUrl('user', value)).toBe(expected)
  })

  it('should give the portrait pointer of a user', () => {
    const value = { username: 'staff' }
    const expected = ['/portrait_huge']
    const entry = vimeo.getIconEntry('user', value)

    expect(entry?.pointers).toEqual(expected)
  })

  it('should read the default portrait as a placeholder', () => {
    const value = 'https://i.vimeocdn.com/portrait/defaults-blue-v2_300x300?region=us'
    const isPlaceholder = vimeo.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should not read an uploaded portrait as a placeholder', () => {
    const value =
      'https://i.vimeocdn.com/portrait/121863746_300x300?subrect=0%2C0%2C344%2C344&r=cover&v=1&region=us'
    const isPlaceholder = vimeo.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBeUndefined()
  })

  it('should read the default portrait with an extension as a placeholder', () => {
    const value = 'https://i.vimeocdn.com/portrait/defaults-blue_300x300.png'
    const isPlaceholder = vimeo.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should build the API URL of a likes page', () => {
    const value = { username: 'staff' }
    const expected = 'https://vimeo.com/api/v2/staff/info.json'

    expect(vimeo.buildUrl('likes', value)).toBe(expected)
  })

  it('should build the image of the owner of an appearances feed', () => {
    const value = { username: 'adamskyagency' }
    const expected = 'https://vimeo.com/api/v2/adamskyagency/info.json'

    expect(vimeo.buildUrl('appearances', value)).toBe(expected)
  })

  it('should build the image of the owner of a videos feed', () => {
    const value = { username: 'staff' }
    const expected = 'https://vimeo.com/api/v2/staff/info.json'

    expect(vimeo.buildUrl('videos', value)).toBe(expected)
  })
})
