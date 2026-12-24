import { describe, expect, it } from 'bun:test'
import { bangumi } from './bangumi.js'

describe('bangumi', () => {
  it('should build the API URL of a user', () => {
    const value = { username: 'sai' }
    const expected = 'https://api.bgm.tv/v0/users/sai'

    expect(bangumi.buildUrl('user', value)).toBe(expected)
  })

  it('should give the avatar pointer of a user', () => {
    const value = { username: 'sai' }
    const expected = ['/avatar/large']
    const entry = bangumi.getIconEntry('user', value)

    expect(entry?.pointers).toEqual(expected)
  })

  it('should read the default avatar as a placeholder', () => {
    const value = 'https://lain.bgm.tv/pic/user/l/icon.jpg'
    const isPlaceholder = bangumi.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should read a resized default avatar as a placeholder', () => {
    const value = 'https://lain.bgm.tv/r/200/pic/user/l/icon.jpg'
    const isPlaceholder = bangumi.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should not read an uploaded avatar', () => {
    const value = 'https://lain.bgm.tv/pic/user/l/000/00/00/2.jpg?r=1322480632'

    expect(bangumi.readUrl(value)).toBeUndefined()
  })

  it('should build the image of the owner of a collections feed', () => {
    const value = { username: 'sai' }
    const expected = 'https://api.bgm.tv/v0/users/sai'

    expect(bangumi.buildUrl('collections', value)).toBe(expected)
  })

  it('should build the image of the owner of a timeline feed', () => {
    const value = { username: 'sai' }
    const expected = 'https://api.bgm.tv/v0/users/sai'

    expect(bangumi.buildUrl('timeline', value)).toBe(expected)
  })
})
