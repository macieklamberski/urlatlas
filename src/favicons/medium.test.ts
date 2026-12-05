import { describe, expect, it } from 'bun:test'
import { medium } from './medium.js'

describe('medium', () => {
  it('should read a square image', () => {
    const value = 'https://cdn-images-1.medium.com/fit/c/150/150/1*Oa7aZoW8TPZrQjlKYzH5dg.jpeg'
    const expected = 'icon'
    const key = medium.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should not read an image that is not square', () => {
    const value = 'https://cdn-images-1.medium.com/fit/c/300/100/0*def456.jpeg'

    expect(medium.readUrl(value)).toBeUndefined()
  })

  it('should read a square image on the image host pages link', () => {
    const value = 'https://miro.medium.com/v2/resize:fill:150:150/1*Oa7aZoW8TPZrQjlKYzH5dg.jpeg'
    const expected = 'icon'
    const key = medium.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should not read an image that is not square on the image host pages link', () => {
    const value = 'https://miro.medium.com/v2/resize:fill:160:106/1*NMXyOoeQu3L1ZAXqf8QIYw.jpeg'

    expect(medium.readUrl(value)).toBeUndefined()
  })

  it('should read the wordmark as a placeholder on the image host pages link', () => {
    const value = 'https://miro.medium.com/v2/resize:fill:150:150/1*TGH72Nnw24QL3iV9IOm4VA.png'
    const expected = 'placeholder'
    const key = medium.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should read the default avatar of a user as a placeholder', () => {
    const value = 'https://cdn-images-1.medium.com/fit/c/150/150/1*dmbNkD5D-u45r44go_cf0g.png'
    const expected = 'placeholder'
    const key = medium.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should read the default avatar as a placeholder on the image host pages link', () => {
    const value = 'https://miro.medium.com/v2/resize:fill:96:96/1*dmbNkD5D-u45r44go_cf0g.png'
    const expected = 'placeholder'
    const key = medium.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should read the wordmark as a placeholder', () => {
    const value = 'https://cdn-images-1.medium.com/fit/c/150/150/1*TGH72Nnw24QL3iV9IOm4VA.png'
    const expected = 'placeholder'
    const key = medium.readUrl(value)?.key

    expect(key).toBe(expected)
  })
})
