import { describe, expect, it } from 'bun:test'
import type { UrlRow } from 'urlmason'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { kaltura } from './kaltura.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://cdnapisec.kaltura.com/p/1660902/thumbnail/entry_id/1_1pavfxkg/width/640',
    'entry',
    { scheme: 'https', partner: '1660902', entryId: '1_1pavfxkg' },
  ],
  [
    'https://api.ca.kaltura.com/p/148/thumbnail/entry_id/0_b5f0p6m7/width/640',
    'entry',
    { scheme: 'https', partner: '148', entryId: '0_b5f0p6m7' },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://cdnapisec.kaltura.com/p/1660902/thumbnail/entry_id/1_1pavfxkg/width/320',
]

describe('kaltura', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(kaltura, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(kaltura.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of an entry', () => {
    const values = {
      partner: '1660902',
      entryId: '1_1pavfxkg',
    }
    const expected =
      'https://cdnapisec.kaltura.com/p/1660902/thumbnail/entry_id/1_1pavfxkg/width/640'

    expect(kaltura.buildUrl('entry', values)).toBe(expected)
  })

  it('should build the thumbnail of an entry on the Canadian host', () => {
    const values = {
      partner: '148',
      entryId: '0_b5f0p6m7',
    }
    const select = (row: UrlRow) => row.variant === 'ca'
    const expected = 'https://api.ca.kaltura.com/p/148/thumbnail/entry_id/0_b5f0p6m7/width/640'

    expect(kaltura.buildUrl('entry', values, { select })).toBe(expected)
  })

  it('should read the host of an entry on the Canadian host', () => {
    const value = 'https://api.ca.kaltura.com/p/148/thumbnail/entry_id/0_b5f0p6m7/width/640'
    const variant = kaltura.readUrl(value)?.row.variant

    expect(variant).toBe('ca')
  })
})
