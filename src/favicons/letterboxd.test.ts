import { describe, expect, it } from 'bun:test'
import { letterboxd } from './letterboxd.js'

describe('letterboxd', () => {
  it('should read the default avatar of any size as a placeholder', () => {
    const value = 'https://s.ltrbxd.com/static/img/avatar48-DSi8lXxI.png'
    const expected = 'placeholder'
    const key = letterboxd.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should write a resized avatar as the largest crop', () => {
    const value =
      'https://a.ltrbxd.com/resized/avatar/upload/1/2/3/4/shard/avtr-0-48-0-48-crop.jpg?v=abc123'
    const expected =
      'https://a.ltrbxd.com/resized/avatar/upload/1/2/3/4/shard/avtr-0-1000-0-1000-crop.jpg?v=abc123'

    expect(letterboxd.getMainFaviconUrl(value)).toBe(expected)
  })
})
