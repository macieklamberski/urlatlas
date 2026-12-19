import { describe, expect, it } from 'bun:test'
import { hearthis } from './hearthis.js'

describe('hearthis', () => {
  it('should build the API URL of a profile', () => {
    const value = { username: 'respectmusic' }
    const expected = 'https://api-v2.hearthis.at/respectmusic/'

    expect(hearthis.buildUrl('profile', value)).toBe(expected)
  })

  it('should give the avatar pointer of a profile', () => {
    const value = { username: 'respectmusic' }
    const expected = ['/avatar_url']
    const entry = hearthis.getIconEntry('profile', value)

    expect(entry?.pointers).toEqual(expected)
  })

  it('should read the stock user image as a placeholder', () => {
    const value =
      'https://img.hearthis.at/7/5/8/_/uploads/dummy/user/w512_h512_q70_ptrue_v2_----cropped_user_00857.png'
    const isPlaceholder = hearthis.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })
})
