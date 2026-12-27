import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, FileCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { googledrive } from './googledrive.js'

const fileCases: Array<FileCase> = [
  [
    'https://drive.usercontent.google.com/download?id=0B7EVK8r0v71pZjFTYXZWM3FlRnM&export=download&confirm=t',
    'file',
    { scheme: 'https', id: '0B7EVK8r0v71pZjFTYXZWM3FlRnM' },
  ],
  [
    'https://drive.google.com/uc?export=download&id=1mfIjYMk3XStUeBh5Wo3GTofVdqVbEK1f',
    'file',
    { scheme: 'https', host: 'drive.google.com', id: '1mfIjYMk3XStUeBh5Wo3GTofVdqVbEK1f' },
  ],
]

const refusedFileValues: Array<string> = [
  'https://drive.google.com/drive/folders/0B7EVK8r0v71pTUZsaXdaSnZBZzg',
  'https://drive.google.com/file/u/me/d/0B7EVK8r0v71pZjFTYXZWM3FlRnM/view', // Constructed.
  'https://example.com/uc?export=download&id=1mfIjYMk3XStUeBh5Wo3GTofVdqVbEK1f',
  'https://docs.google.com/a/example.com/viewer?a=v&pid=sites&srcid=a2llbmdpYW5ndGVjLmVkdS52bnxmb3J3ZWJ8Z3g6M2E0ZTNlOTJkOWFlZTRjYg&embedded=true',
]

const fileMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://drive.google.com/file/d/0B_sgF3n4MJzKMDdFVGFqWVIycEE/preview?resourceKey=0-qXVUH0KR3VvR5Zq-OEQWjw',
    'https://drive.usercontent.google.com/download?id=0B_sgF3n4MJzKMDdFVGFqWVIycEE&export=download&confirm=t&resourcekey=0-qXVUH0KR3VvR5Zq-OEQWjw',
  ],
  [
    'https://docs.google.com/viewer?srcid=0B-faMs6O3fVrMTViZDA3ZTAtOGE5NC00YzRiLTk5MTktZDQxZTdiOTQ5NWQy&pid=explorer&efh=false&a=v&chrome=false&embedded=true',
    'https://drive.usercontent.google.com/download?id=0B-faMs6O3fVrMTViZDA3ZTAtOGE5NC00YzRiLTk5MTktZDQxZTdiOTQ5NWQy&export=download&confirm=t',
  ],
  [
    'https://docs.google.com/a/example.com/viewer?a=v&pid=explorer&chrome=false&embedded=true&srcid=0B-faMs6O3fVrMTViZDA3ZTAtOGE5NC00YzRiLTk5MTktZDQxZTdiOTQ5NWQy&hl=en',
    'https://drive.usercontent.google.com/download?id=0B-faMs6O3fVrMTViZDA3ZTAtOGE5NC00YzRiLTk5MTktZDQxZTdiOTQ5NWQy&export=download&confirm=t',
  ],
  [
    'https://drive.google.com/file/d/1lO0JGojMJBGqybJs7rM4vufF2K9_D2aS/view/',
    'https://drive.usercontent.google.com/download?id=1lO0JGojMJBGqybJs7rM4vufF2K9_D2aS&export=download&confirm=t',
  ],
  [
    'https://drive.google.com/file/d/0B7EVK8r0v71pZjFTYXZWM3FlRnM',
    'https://drive.usercontent.google.com/download?id=0B7EVK8r0v71pZjFTYXZWM3FlRnM&export=download&confirm=t',
  ],
  [
    'https://drive.google.com/file/u/0/d/0B7EVK8r0v71pZjFTYXZWM3FlRnM/view',
    'https://drive.usercontent.google.com/download?id=0B7EVK8r0v71pZjFTYXZWM3FlRnM&export=download&confirm=t',
  ],
  [
    'https://drive.google.com/a/example.com/file/d/0B7EVK8r0v71pZjFTYXZWM3FlRnM/view',
    'https://drive.usercontent.google.com/download?id=0B7EVK8r0v71pZjFTYXZWM3FlRnM&export=download&confirm=t',
  ],
  [
    'https://drive.google.com/file/d/0B7EVK8r0v71pZjFTYXZWM3FlRnM/edit?usp=sharing&resourcekey=0-abc',
    'https://drive.usercontent.google.com/download?id=0B7EVK8r0v71pZjFTYXZWM3FlRnM&export=download&confirm=t&resourcekey=0-abc',
  ],
  [
    'https://drive.google.com/uc?export=download&id=0B7EVK8r0v71pZjFTYXZWM3FlRnM',
    'https://drive.usercontent.google.com/download?id=0B7EVK8r0v71pZjFTYXZWM3FlRnM&export=download&confirm=t',
  ],
  [
    'http://drive.google.com/file/d/1mfIjYMk3XStUeBh5Wo3GTofVdqVbEK1f/view?usp=drive_link',
    'http://drive.usercontent.google.com/download?id=1mfIjYMk3XStUeBh5Wo3GTofVdqVbEK1f&export=download&confirm=t',
  ],
  [
    'https://docs.google.com/file/d/0ByrtauTmPYKtR3dPN0lxY2hwdFE/preview',
    'https://drive.usercontent.google.com/download?id=0ByrtauTmPYKtR3dPN0lxY2hwdFE&export=download&confirm=t',
  ],
]

describe('googledrive', () => {
  it.each(fileCases)('should read %s as the %s file', (value, key, params) => {
    expectRead(googledrive, [value, key, params], false)
  })

  it.each(refusedFileValues)('should return undefined for %s', (value) => {
    expect(googledrive.readUrl(value)).toBeUndefined()
  })

  it.each(fileMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(googledrive, [value, expected], false)
  })
})
