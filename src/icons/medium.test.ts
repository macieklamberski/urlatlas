import { describe, expect, it } from 'bun:test'
import { medium } from './medium.js'

describe('medium', () => {
  it('should read a square image', () => {
    const value = 'https://cdn-images-1.medium.com/fit/c/150/150/1*Oa7aZoW8TPZrQjlKYzH5dg.jpeg'
    const expected = 'image'
    const key = medium.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should not read an image that is not square', () => {
    const value = 'https://cdn-images-1.medium.com/fit/c/300/100/0*def456.jpeg'

    expect(medium.readUrl(value)).toBeUndefined()
  })

  it('should read a square image on the image host pages link', () => {
    const value = 'https://miro.medium.com/v2/resize:fill:150:150/1*Oa7aZoW8TPZrQjlKYzH5dg.jpeg'
    const expected = 'image'
    const key = medium.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should not read an image that is not square on the image host pages link', () => {
    const value = 'https://miro.medium.com/v2/resize:fill:160:106/1*NMXyOoeQu3L1ZAXqf8QIYw.jpeg'

    expect(medium.readUrl(value)).toBeUndefined()
  })

  it('should read the wordmark as the placeholder of a publication', () => {
    const value = 'https://cdn-images-1.medium.com/fit/c/150/150/1*TGH72Nnw24QL3iV9IOm4VA.png'
    const expected = 'publication'
    const match = medium.readUrl(value)

    expect(match?.key).toBe(expected)
    expect(match?.row.isPlaceholder).toBe(true)
  })

  it('should read the wordmark on the image host pages link as a placeholder', () => {
    const value = 'https://miro.medium.com/v2/resize:fill:150:150/1*TGH72Nnw24QL3iV9IOm4VA.png'
    const isPlaceholder = medium.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should read the default avatar as the placeholder of a user', () => {
    const value = 'https://cdn-images-1.medium.com/fit/c/150/150/1*dmbNkD5D-u45r44go_cf0g.png'
    const expected = 'user'
    const match = medium.readUrl(value)

    expect(match?.key).toBe(expected)
    expect(match?.row.isPlaceholder).toBe(true)
  })

  it('should read the default avatar on the image host pages link as a placeholder', () => {
    const value = 'https://miro.medium.com/v2/resize:fill:96:96/1*dmbNkD5D-u45r44go_cf0g.png'
    const isPlaceholder = medium.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should write a crop on the older host as the same crop on miro', () => {
    const value =
      'https://cdn-images-1.medium.com/v2/resize:fill:150:150/1*Oa7aZoW8TPZrQjlKYzH5dg.jpeg'
    const expected = 'https://miro.medium.com/v2/resize:fill:150:150/1*Oa7aZoW8TPZrQjlKYzH5dg.jpeg'

    expect(medium.getMainUrl(value)).toBe(expected)
  })
})
