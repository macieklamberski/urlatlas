import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { documentcloud } from './documentcloud.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://s3.documentcloud.org/documents/22187494/pages/chino_2019-20_attachments-p1-normal.gif',
    'document',
    { scheme: 'https', documentId: '22187494', slug: 'chino_2019-20_attachments' },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://s3.documentcloud.org/documents/22187494/chino_2019-20_attachments.pdf',
]

describe('documentcloud', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(documentcloud, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(documentcloud.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a document', () => {
    const values = {
      documentId: '22187494',
      slug: 'chino_2019-20_attachments',
    }
    const expected =
      'https://s3.documentcloud.org/documents/22187494/pages/chino_2019-20_attachments-p1-normal.gif'

    expect(documentcloud.buildUrl('document', values)).toBe(expected)
  })
})
