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
]

const fileMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://drive.google.com/file/d/0B7EVK8r0v71pZjFTYXZWM3FlRnM/edit',
    'https://drive.usercontent.google.com/download?id=0B7EVK8r0v71pZjFTYXZWM3FlRnM&export=download&confirm=t',
  ],
  [
    'https://drive.google.com/file/d/0B7EVK8r0v71pZjFTYXZWM3FlRnM',
    'https://drive.usercontent.google.com/download?id=0B7EVK8r0v71pZjFTYXZWM3FlRnM&export=download&confirm=t',
  ],
  [
    'https://drive.google.com/file/d/0B7EVK8r0v71pZjFTYXZWM3FlRnM/',
    'https://drive.usercontent.google.com/download?id=0B7EVK8r0v71pZjFTYXZWM3FlRnM&export=download&confirm=t',
  ],
  [
    'https://drive.google.com/file/u/0/d/0B7EVK8r0v71pZjFTYXZWM3FlRnM/view',
    'https://drive.usercontent.google.com/download?id=0B7EVK8r0v71pZjFTYXZWM3FlRnM&export=download&confirm=t',
  ],
  [
    'https://drive.google.com/file/u/1/d/0B7EVK8r0v71pZjFTYXZWM3FlRnM/preview',
    'https://drive.usercontent.google.com/download?id=0B7EVK8r0v71pZjFTYXZWM3FlRnM&export=download&confirm=t',
  ],
  [
    'https://drive.google.com/file/u/0/d/0B7EVK8r0v71pZjFTYXZWM3FlRnM/edit',
    'https://drive.usercontent.google.com/download?id=0B7EVK8r0v71pZjFTYXZWM3FlRnM&export=download&confirm=t',
  ],
  [
    'https://drive.google.com/file/u/0/d/0B7EVK8r0v71pZjFTYXZWM3FlRnM',
    'https://drive.usercontent.google.com/download?id=0B7EVK8r0v71pZjFTYXZWM3FlRnM&export=download&confirm=t',
  ],
  [
    'https://drive.google.com/a/example.com/file/d/0B7EVK8r0v71pZjFTYXZWM3FlRnM/view',
    'https://drive.usercontent.google.com/download?id=0B7EVK8r0v71pZjFTYXZWM3FlRnM&export=download&confirm=t',
  ],
  [
    'https://drive.google.com/a/example.com/file/d/0B7EVK8r0v71pZjFTYXZWM3FlRnM/preview',
    'https://drive.usercontent.google.com/download?id=0B7EVK8r0v71pZjFTYXZWM3FlRnM&export=download&confirm=t',
  ],
  [
    'https://drive.google.com/a/example.com/file/d/0B7EVK8r0v71pZjFTYXZWM3FlRnM/edit',
    'https://drive.usercontent.google.com/download?id=0B7EVK8r0v71pZjFTYXZWM3FlRnM&export=download&confirm=t',
  ],
  [
    'https://drive.google.com/a/example.com/file/d/0B7EVK8r0v71pZjFTYXZWM3FlRnM',
    'https://drive.usercontent.google.com/download?id=0B7EVK8r0v71pZjFTYXZWM3FlRnM&export=download&confirm=t',
  ],
  [
    'https://drive.google.com/a/example.com/file/d/0B7EVK8r0v71pZjFTYXZWM3FlRnM/',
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
