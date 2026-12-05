import { describe, expect, it } from 'bun:test'
import { pinterest } from './pinterest.js'

describe('pinterest', () => {
  it('should read the default avatar as a placeholder', () => {
    const value = 'https://s.pinimg.com/images/user/default_280.png'
    const expected = 'placeholder'
    const key = pinterest.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should not read an uploaded avatar', () => {
    const value = 'https://i.pinimg.com/280x280_RS/37/a1/75/37a175e6d2431425576f0b8f81389394.jpg'

    expect(pinterest.readUrl(value)).toBeUndefined()
  })
})
