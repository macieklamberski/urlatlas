import { describe, expect, it } from 'bun:test'
import { audioboom } from './audioboom.js'

describe('audioboom', () => {
  it('should build the API URL of a channel', () => {
    const value = { channelId: '5071123' }
    const expected = 'https://api.audioboom.com/channels/5071123'

    expect(audioboom.buildUrl('channel', value)).toBe(expected)
  })

  it('should give the logo pointer of a channel', () => {
    const value = { channelId: '5071123' }
    const expected = ['/body/channel/urls/logo_image/original']
    const entry = audioboom.getIconEntry('channel', value)

    expect(entry?.pointers).toEqual(expected)
  })

  it('should build the API URL of a playlist', () => {
    const value = { playlistId: '1303121' }
    const expected = 'https://api.audioboom.com/playlists/1303121'

    expect(audioboom.buildUrl('playlist', value)).toBe(expected)
  })

  it('should give the image pointer of a playlist', () => {
    const value = { playlistId: '1303121' }
    const expected = ['/body/playlist/image']
    const entry = audioboom.getIconEntry('playlist', value)

    expect(entry?.pointers).toEqual(expected)
  })

  it('should build the image of the owner of a podcast feed', () => {
    const value = { channelId: '5071123' }
    const expected = 'https://api.audioboom.com/channels/5071123'

    expect(audioboom.buildUrl('podcast', value)).toBe(expected)
  })
})
