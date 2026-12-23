import { describe, expect, it } from 'bun:test'
import { qiita } from './qiita.js'

describe('qiita', () => {
  it('should build the API URL of a user', () => {
    const value = { username: 'jnchito' }
    const expected = 'https://qiita.com/api/v2/users/jnchito'

    expect(qiita.buildUrl('user', value)).toBe(expected)
  })

  it('should give the profile image pointer of a user', () => {
    const value = { username: 'jnchito' }
    const expected = ['/profile_image_url']
    const entry = qiita.getIconEntry('user', value)

    expect(entry?.pointers).toEqual(expected)
  })

  it('should build the image of the owner of a posts feed', () => {
    const value = { username: 'Qiita' }
    const expected = 'https://qiita.com/api/v2/users/Qiita'

    expect(qiita.buildUrl('posts', value)).toBe(expected)
  })
})
