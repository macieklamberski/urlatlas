import { describe, expect, it } from 'bun:test'
import type { UrlRow } from 'urlmason'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { zohoworkdrive } from './zohoworkdrive.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://previewengine.zohoexternal.com/thumbnail/WD/ltzse3c88230e6abf4698ade713b8f0c69178?size=l',
    'file',
    { scheme: 'https', fileId: 'ltzse3c88230e6abf4698ade713b8f0c69178' },
  ],
  [
    'https://previewengine.zohopublic.eu/thumbnail/WD/cp48bb8302fb39e9d4e65b0e31dc6f6de9fd9?size=l',
    'file',
    { scheme: 'https', fileId: 'cp48bb8302fb39e9d4e65b0e31dc6f6de9fd9' },
  ],
  [
    'https://previewengine.zohoexternal.in/thumbnail/WD/4dz5i6485a1dc2f854e80b9d45431c268cab1?size=l',
    'file',
    { scheme: 'https', fileId: '4dz5i6485a1dc2f854e80b9d45431c268cab1' },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://workdrive.zohoexternal.com/embed/ltzse3c88230e6abf4698ade713b8f0c69178',
]

describe('zohoworkdrive', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(zohoworkdrive, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(zohoworkdrive.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a file on the com data centre', () => {
    const values = { fileId: 'ltzse3c88230e6abf4698ade713b8f0c69178' }
    const expected =
      'https://previewengine.zohoexternal.com/thumbnail/WD/ltzse3c88230e6abf4698ade713b8f0c69178?size=l'

    expect(zohoworkdrive.buildUrl('file', values)).toBe(expected)
  })

  it('should build the thumbnail of a file on the eu data centre', () => {
    const values = { fileId: 'cp48bb8302fb39e9d4e65b0e31dc6f6de9fd9' }
    const select = (row: UrlRow) => row.variant === 'eu'
    const expected =
      'https://previewengine.zohopublic.eu/thumbnail/WD/cp48bb8302fb39e9d4e65b0e31dc6f6de9fd9?size=l'

    expect(zohoworkdrive.buildUrl('file', values, { select })).toBe(expected)
  })

  it('should build the thumbnail of a file on the in data centre', () => {
    const values = { fileId: '4dz5i6485a1dc2f854e80b9d45431c268cab1' }
    const select = (row: UrlRow) => row.variant === 'in'
    const expected =
      'https://previewengine.zohoexternal.in/thumbnail/WD/4dz5i6485a1dc2f854e80b9d45431c268cab1?size=l'

    expect(zohoworkdrive.buildUrl('file', values, { select })).toBe(expected)
  })

  it('should read the data centre of a file on the eu domain', () => {
    const value =
      'https://previewengine.zohopublic.eu/thumbnail/WD/cp48bb8302fb39e9d4e65b0e31dc6f6de9fd9?size=l'
    const variant = zohoworkdrive.readUrl(value)?.row.variant

    expect(variant).toBe('eu')
  })

  it('should read the data centre of a file on the in domain', () => {
    const value =
      'https://previewengine.zohoexternal.in/thumbnail/WD/4dz5i6485a1dc2f854e80b9d45431c268cab1?size=l'
    const variant = zohoworkdrive.readUrl(value)?.row.variant

    expect(variant).toBe('in')
  })
})
