import { describe, expect, it } from 'bun:test'
import { myanimelist } from './myanimelist.js'

describe('myanimelist', () => {
  it('should keep a user image with its signature', () => {
    const value =
      'https://cdn.myanimelist.net/s/common/userimages/c3f4dc4a-ef1f-48d2-970b-cd23a8cc37ad_225w?s=012c053fba954194fcef80b68f1e13c3'
    const expected =
      'https://cdn.myanimelist.net/s/common/userimages/c3f4dc4a-ef1f-48d2-970b-cd23a8cc37ad_225w?s=012c053fba954194fcef80b68f1e13c3'

    expect(myanimelist.getMainFaviconUrl(value)).toBe(expected)
  })

  it('should read the question mark as a placeholder', () => {
    const value = 'https://cdn.myanimelist.net/images/questionmark_50.gif'
    const expected = 'placeholder'
    const key = myanimelist.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should not read an image outside the user images', () => {
    const value = 'https://cdn.myanimelist.net/images/logo.png'

    expect(myanimelist.readUrl(value)).toBeUndefined()
  })
})
