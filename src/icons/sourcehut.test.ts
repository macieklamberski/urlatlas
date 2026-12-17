import { describe, expect, it } from 'bun:test'
import { sourcehut } from './sourcehut.js'

describe('sourcehut', () => {
  it('should read an avatar as the user icon', () => {
    const value =
      'https://s3.sr.ht/meta.sr.ht/avatars/10301d7605f6f84b46f1c454a2c7ebc806c6f4e221954e2d4551ff9d201ca3ba.jpg'
    const expected = 'user'
    const key = sourcehut.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should keep an avatar as its main URL', () => {
    const value =
      'https://s3.sr.ht/meta.sr.ht/avatars/01a831e8ee3dc7b1792ae8db8a94bfcf84be2f3fbe87931d4f976d59664ced5e.png'
    const expected =
      'https://s3.sr.ht/meta.sr.ht/avatars/01a831e8ee3dc7b1792ae8db8a94bfcf84be2f3fbe87931d4f976d59664ced5e.png'

    expect(sourcehut.getMainUrl(value)).toBe(expected)
  })

  it('should not read an image of another meta.sr.ht path', () => {
    const value = 'https://s3.sr.ht/meta.sr.ht/logos/0f3c.png'

    expect(sourcehut.readUrl(value)).toBeUndefined()
  })
})
