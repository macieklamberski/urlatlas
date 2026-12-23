import { describe, expect, it } from 'bun:test'
import { note } from './note.js'

describe('note', () => {
  it('should build the creators API URL of a user with its pointer', () => {
    const value = { username: 'info' }
    const expected = 'https://note.com/api/v2/creators/info'

    expect(note.buildUrl('user', value)).toEqual(expected)
  })

  it('should read a preset image as a placeholder', () => {
    const value =
      'https://assets.st-note.com/poc-image/manual/preset_user_image/production/ic0567a0e070c.jpg'
    const isPlaceholder = note.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should read a resized preset image as a placeholder', () => {
    const value =
      'https://assets.st-note.com/poc-image/manual/preset_user_image/production/ic0567a0e070c.jpg?width=330'
    const isPlaceholder = note.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should read the stock default image as a placeholder', () => {
    const value =
      'https://d2l930y2yx77uc.cloudfront.net/assets/default/default_profile_4-e3b57528da29acad20d5a2db33268c87f1d39015448757ddf346d60fb5861e49.png'
    const isPlaceholder = note.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should not read an uploaded image', () => {
    const value =
      'https://assets.st-note.com/production/uploads/images/2321/profile_d32d876618e90f058cfac5eaee18c3cb.jpg'

    expect(note.readUrl(value)).toBeUndefined()
  })

  it('should build the API URL of a magazine', () => {
    const value = {
      username: 'notemag',
      magazine: 'm7244518f06ae',
    }
    const expected = 'https://note.com/api/v1/magazines/m7244518f06ae'

    expect(note.buildUrl('magazine', value)).toBe(expected)
  })

  it('should give the cover pointer of a magazine', () => {
    const value = {
      username: 'notemag',
      magazine: 'm7244518f06ae',
    }
    const expected = ['/data/cover']
    const entry = note.getIconEntry('magazine', value)

    expect(entry?.pointers).toEqual(expected)
  })

  it('should build the image of the owner of a blog feed', () => {
    const value = { username: 'info' }
    const expected = 'https://note.com/api/v2/creators/info'

    expect(note.buildUrl('blog', value)).toBe(expected)
  })
})
