import { describe, expect, it } from 'bun:test'
import { producthunt } from './producthunt.js'

describe('producthunt', () => {
  it("should read Product Hunt's own logo as a placeholder", () => {
    const value =
      'https://ph-static.imgix.net/product-hunt-logo-horizontal-orange-background.png?auto=format'
    const expected = 'placeholder'
    const key = producthunt.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should build the logo of a product', () => {
    const value = { logoUuid: '5e906c86-5776-4ef0-9841-2b76dea8e255.jpeg' }
    const expected = 'https://ph-files.imgix.net/5e906c86-5776-4ef0-9841-2b76dea8e255.jpeg'

    expect(producthunt.getFaviconUrl('icon', { values: value })).toBe(expected)
  })

  it('should write a topic image as its square crop', () => {
    const value = 'https://ph-files.imgix.net/5e906c86-5776-4ef0-9841-2b76dea8e255.jpeg?auto=format'
    const expected =
      'https://ph-files.imgix.net/5e906c86-5776-4ef0-9841-2b76dea8e255.jpeg?fit=crop&w=256&h=256'

    expect(producthunt.getMainFaviconUrl(value)).toBe(expected)
  })
})
