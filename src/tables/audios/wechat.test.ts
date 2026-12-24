import { describe, expect, it } from 'bun:test'
import type { AudioCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { wechat } from './wechat.js'

const audioCases: Array<AudioCase> = [
  [
    'https://res.wx.qq.com/voice/getvoice?mediaid=MzU5OTA4NjM0Nl8yMjQ3NTQ4NjI3',
    'voice',
    { scheme: 'https', mediaId: 'MzU5OTA4NjM0Nl8yMjQ3NTQ4NjI3' },
  ],
]

const refusedAudioValues: Array<string> = [
  'https://res.wx.qq.com/voice/getvoice',
  'https://res.wx.qq.com/voice/getvoice?voice_encode_fileid=MzU5OTA4NjM0Nl8yMjQ3NTQ4NjI3',
]

describe('wechat', () => {
  it.each(audioCases)('should read %s as the %s audio', (value, key, params) => {
    expectRead(wechat, [value, key, params], false)
  })

  it.each(refusedAudioValues)('should return undefined for %s', (value) => {
    expect(wechat.readUrl(value)).toBeUndefined()
  })

  it('should build the mp3 of a voice message', () => {
    const values = { mediaId: 'MzU5OTA4NjM0Nl8yMjQ3NTQ4NjI3' }
    const expected = 'https://res.wx.qq.com/voice/getvoice?mediaid=MzU5OTA4NjM0Nl8yMjQ3NTQ4NjI3'

    expect(wechat.buildUrl('voice', values)).toBe(expected)
  })

  it('should encode an ampersand in the id', () => {
    const values = { mediaId: 'MzU5OTA4NjM0Nl8yMjQ3NTQ4NjI3&mediaid=other' }
    const expected =
      'https://res.wx.qq.com/voice/getvoice?mediaid=MzU5OTA4NjM0Nl8yMjQ3NTQ4NjI3%26mediaid=other'

    expect(wechat.buildUrl('voice', values)).toBe(expected)
  })
})
