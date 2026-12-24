import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { zohoworkdrive } from './zohoworkdrive.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://workdrive.zohoexternal.com/embed/ltzse3c88230e6abf4698ade713b8f0c69178',
    'file',
    { fileId: 'ltzse3c88230e6abf4698ade713b8f0c69178' },
  ],
  [
    'https://workdrive.zoho.com/embed/nyn890d57781aad364bac82edd53e2a1d6b36?loop=true',
    'file',
    { fileId: 'nyn890d57781aad364bac82edd53e2a1d6b36', loop: 'true' },
  ],
  [
    'https://workdrive.zohopublic.com/embed/ltzse3c88230e6abf4698ade713b8f0c69178',
    'file',
    { fileId: 'ltzse3c88230e6abf4698ade713b8f0c69178' },
  ],
  [
    'https://workdrive.zohopublic.eu/embed/cp48bb8302fb39e9d4e65b0e31dc6f6de9fd9',
    'file',
    { fileId: 'cp48bb8302fb39e9d4e65b0e31dc6f6de9fd9' },
  ],
  [
    'https://workdrive.zohoexternal.in/embed/4dz5i6485a1dc2f854e80b9d45431c268cab1',
    'file',
    { fileId: '4dz5i6485a1dc2f854e80b9d45431c268cab1' },
  ],
  [
    'https://workdrive.zohoexternal.com/embed/JANRP2D360F279B9F47B5AC474C09B88B6A81',
    'file',
    { fileId: 'JANRP2D360F279B9F47B5AC474C09B88B6A81' },
  ],
  [
    'https://workdrive.zohoexternal.com/external/b8c94010215e9f50b3809aa3171a89ced5a60318b6c73663eca74e7ffae86d81',
    'link',
    { linkId: 'b8c94010215e9f50b3809aa3171a89ced5a60318b6c73663eca74e7ffae86d81' },
  ],
  [
    'https://workdrive.zohopublic.com/external/0f61d112fbf1cac326130a3a1e186a3d2f519307b5d9a8abf4cc8a85a0c3a35a/embed',
    'link',
    { linkId: '0f61d112fbf1cac326130a3a1e186a3d2f519307b5d9a8abf4cc8a85a0c3a35a' },
  ],
  [
    'https://workdrive.zoho.com/external/b8c94010215e9f50b3809aa3171a89ced5a60318b6c73663eca74e7ffae86d81',
    'link',
    { linkId: 'b8c94010215e9f50b3809aa3171a89ced5a60318b6c73663eca74e7ffae86d81' },
  ],
  [
    'https://workdrive.zohoexternal.eu/embed/cp48bb8302fb39e9d4e65b0e31dc6f6de9fd9?loop=true',
    'file',
    { fileId: 'cp48bb8302fb39e9d4e65b0e31dc6f6de9fd9', loop: 'true' },
  ],
  [
    'https://workdrive.zohopublic.eu/external/0f61d112fbf1cac326130a3a1e186a3d2f519307b5d9a8abf4cc8a85a0c3a35a',
    'link',
    { linkId: '0f61d112fbf1cac326130a3a1e186a3d2f519307b5d9a8abf4cc8a85a0c3a35a' },
  ],
  [
    'https://workdrive.zohopublic.eu/external/0f61d112fbf1cac326130a3a1e186a3d2f519307b5d9a8abf4cc8a85a0c3a35a/embed',
    'link',
    { linkId: '0f61d112fbf1cac326130a3a1e186a3d2f519307b5d9a8abf4cc8a85a0c3a35a' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://workdrive.zohoexternal.com/EMBED/ltzse3c88230e6abf4698ade713b8f0c69178',
    'file',
    { fileId: 'ltzse3c88230e6abf4698ade713b8f0c69178' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://workdrive.zohoexternal.com/embed/',
  'https://workdrive.zohoexternal.com/embed/janrp2d360f279b9f47b5ac474c09b88b6a81/extra',
  'https://workdrive.zohoexternal.com/embedz/janrp2d360f279b9f47b5ac474c09b88b6a81',
  'https://workdrive.zohoexternal.com/x/embed/janrp2d360f279b9f47b5ac474c09b88b6a81',
  'https://workdrive.zohoexternal.com/external/b8c94010215e9f50b3809aa3171a89ced5a60318b6c73663eca74e7ffae86d81/extra',
  'https://x.workdrive.zohoexternal.com/embed/janrp2d360f279b9f47b5ac474c09b88b6a81',
  'https://evil.test/embed/janrp2d360f279b9f47b5ac474c09b88b6a81',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://workdrive.zoho.com/embed/nyn890d57781aad364bac82edd53e2a1d6b36?loop=true&autoplay=true&toolbar=false&appearance=light&themecolor=green',
    'https://workdrive.zohoexternal.com/embed/nyn890d57781aad364bac82edd53e2a1d6b36?loop=true',
  ],
  [
    'https://workdrive.zohopublic.eu/embed/cp48bb8302fb39e9d4e65b0e31dc6f6de9fd9?toolbar=false&appearance=light&themecolor=green',
    'https://workdrive.zohopublic.eu/embed/cp48bb8302fb39e9d4e65b0e31dc6f6de9fd9',
  ],
  [
    'https://workdrive.zohoexternal.in/embed/4dz5i6485a1dc2f854e80b9d45431c268cab1?toolbar=true',
    'https://workdrive.zohoexternal.in/embed/4dz5i6485a1dc2f854e80b9d45431c268cab1',
  ],
  [
    'https://workdrive.zohopublic.com/external/0f61d112fbf1cac326130a3a1e186a3d2f519307b5d9a8abf4cc8a85a0c3a35a/embed',
    'https://workdrive.zohoexternal.com/external/0f61d112fbf1cac326130a3a1e186a3d2f519307b5d9a8abf4cc8a85a0c3a35a',
  ],
  [
    'https://workdrive.zohoexternal.com/embed/janrp2d360f279b9f47b5ac474c09b88b6a81?utm_source=newsletter',
    'https://workdrive.zohoexternal.com/embed/janrp2d360f279b9f47b5ac474c09b88b6a81',
  ],
  [
    'https://workdrive.zohoexternal.eu/embed/cp48bb8302fb39e9d4e65b0e31dc6f6de9fd9?toolbar=false',
    'https://workdrive.zohopublic.eu/embed/cp48bb8302fb39e9d4e65b0e31dc6f6de9fd9',
  ],
  [
    'https://workdrive.zohopublic.eu/external/0f61d112fbf1cac326130a3a1e186a3d2f519307b5d9a8abf4cc8a85a0c3a35a/embed',
    'https://workdrive.zohopublic.eu/external/0f61d112fbf1cac326130a3a1e186a3d2f519307b5d9a8abf4cc8a85a0c3a35a',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://workdrive.zohoexternal.com/EMBED/ltzse3c88230e6abf4698ade713b8f0c69178',
    'https://workdrive.zohoexternal.com/embed/ltzse3c88230e6abf4698ade713b8f0c69178',
  ],
]

const variantMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://workdrive.zohopublic.eu/embed/abc', 'https://workdrive.zohopublic.eu/embed/abc'],
  [
    'https://workdrive.zohoexternal.in/external/abc/embed',
    'https://workdrive.zohoexternal.in/external/abc',
  ],
  [
    'https://workdrive.zohopublic.eu/external/abc/embed',
    'https://workdrive.zohopublic.eu/external/abc',
  ],
]

describe('zohoworkdrive', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(zohoworkdrive, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(zohoworkdrive.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(zohoworkdrive, [value, expected], false)
  })

  it.each(variantMainUrlCases)('should build %s back through its variant', (value, expected) => {
    const read = zohoworkdrive.readUrl(value)
    const select = (row: NonNullable<typeof read>['row']) => row.variant === read?.row.variant

    expect(read && zohoworkdrive.buildUrl(read.key, read.values, { select })).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(zohoworkdrive, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(zohoworkdrive, [value, expected], true)
    })
  })
})
