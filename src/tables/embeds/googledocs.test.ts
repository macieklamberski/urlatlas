import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { googledocs } from './googledocs.js'

const token =
  '2PACX-1vTFVCyuSBO_oiFX_EoEkx9HLbSuWPBaxbQYfKgCNcmRS4MsEmo4YL8K_nm3G6tphPubYB0fgz1bboGN'

const embedCases: Array<EmbedCase> = [
  [
    `https://docs.google.com/document/d/e/${token}/pub?embedded=true`,
    'published',
    { token, embedded: 'true' },
  ],
  [`https://docs.google.com/document/d/e/${token}/pub`, 'published', { token }],
  [
    `https://docs.google.com/a/example.com/document/d/e/${token}/pub?embedded=true`,
    'published',
    { workspace: 'example.com', token, embedded: 'true' },
  ],
  [
    'https://docs.google.com/document/d/1dpkp6WjVQZfWoh1CaQi3BNFCLf8aTDVW9CHnJmI8snY/pub?embedded=true',
    'published',
    { docId: '1dpkp6WjVQZfWoh1CaQi3BNFCLf8aTDVW9CHnJmI8snY', embedded: 'true' },
  ],
  [
    'https://docs.google.com/a/example.com/document/d/1T9IUy-4pn8IoSF26mqbFf3m4CmzdJDYxtY6lWtUTlmM/pub?embedded=true',
    'published',
    {
      workspace: 'example.com',
      docId: '1T9IUy-4pn8IoSF26mqbFf3m4CmzdJDYxtY6lWtUTlmM',
      embedded: 'true',
    },
  ],
  [
    'https://docs.google.com/document/pub?id=13ZuzQMVth64Ak2_K6UITf6NvmtGETJZQObbaTsHwhAs&embedded=true',
    'published',
    { docId: '13ZuzQMVth64Ak2_K6UITf6NvmtGETJZQObbaTsHwhAs', embedded: 'true' },
  ],
  [
    'https://docs.google.com/document/d/1GIR49vBdsNekn4YIIAi1AvC84yirCwdoqBgqA8UKPWI/preview',
    'document',
    { docId: '1GIR49vBdsNekn4YIIAi1AvC84yirCwdoqBgqA8UKPWI' },
  ],
  [
    'https://docs.google.com/document/d/1aAzhE23-epH5l5wPnB1-hcQrhQCkYMbZtx55nEbCnMY/edit?tab=t.0',
    'document',
    { docId: '1aAzhE23-epH5l5wPnB1-hcQrhQCkYMbZtx55nEbCnMY', tab: 't.0' },
  ],
  [
    'https://docs.google.com/document/d/17EzTWqEAgy02oqEgKphdbjiUAo7BuDWCkmKpSp9qbzk',
    'document',
    { docId: '17EzTWqEAgy02oqEgKphdbjiUAo7BuDWCkmKpSp9qbzk' },
  ],
  [
    'https://docs.google.com/document/d/15gcrtBykB7BNhRTiq-Yg3xMHu4AOJ94bHEIhn152cgA/',
    'document',
    { docId: '15gcrtBykB7BNhRTiq-Yg3xMHu4AOJ94bHEIhn152cgA' },
  ],
  [
    'https://docs.google.com/a/example.com/document/d/13ZuzQMVth64Ak2_K6UITf6NvmtGETJZQObbaTsHwhAs/preview',
    'document',
    { workspace: 'example.com', docId: '13ZuzQMVth64Ak2_K6UITf6NvmtGETJZQObbaTsHwhAs' },
  ],
]

const refusedEmbedValues: Array<string> = [
  `https://docs.google.com/document/d/e/${token}/edit`,
  `https://docs.google.com/document/d/e/${token}/preview`,
  `https://docs.google.com/document/d/e/${token}/pub/extra`,
  `https://docs.google.com/document/d/e/${token}/${token}/pub`,
  `https://docs.google.com/document/x/e/${token}/pub`,
  `https://docs.google.com/x/document/d/e/${token}/pub`,
  `https://docs.google.com/presentation/d/e/${token}/pub`,
  'https://docs.google.com/DOCUMENT/d/1GIR49vBdsNekn4YIIAi1AvC84yirCwdoqBgqA8UKPWI/preview',
  'https://docs.google.com/document/d/1GIR49vBdsNekn4YIIAi1AvC84yirCwdoqBgqA8UKPWI/preview/',
  'https://docs.google.com/document/d/1VEG0aH5kQ19Aq3I0honkir-8m9wTfZoWCyLPMOQIypQ/export?format=pdf',
  'https://docs.google.com/document/d/',
  `https://evil.test/document/d/e/${token}/pub`,
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    `https://docs.google.com/a/example.com/document/d/e/${token}/pub?embedded=true`,
    `https://docs.google.com/document/d/e/${token}/pub?embedded=true`,
  ],
  [
    'https://docs.google.com/document/d/e/2PACX-1vRM0eCZusGQ8hIwm36PXoIubWG2jp_Xj4Kjz7mdf8uuMfWqVdiZ8D3TghKAQOE2jnAU-bDPict6NzN4/pub?embedded=true&rm=minimal',
    'https://docs.google.com/document/d/e/2PACX-1vRM0eCZusGQ8hIwm36PXoIubWG2jp_Xj4Kjz7mdf8uuMfWqVdiZ8D3TghKAQOE2jnAU-bDPict6NzN4/pub?embedded=true',
  ],
  [
    'https://docs.google.com/document/pub?id=13ZuzQMVth64Ak2_K6UITf6NvmtGETJZQObbaTsHwhAs&embedded=true',
    'https://docs.google.com/document/d/13ZuzQMVth64Ak2_K6UITf6NvmtGETJZQObbaTsHwhAs/pub?embedded=true',
  ],
  [
    'https://docs.google.com/document/u/0/d/17yLL7B7yRrhV3J9NuiVuac3hNmjeKTVHnqiEa6UQpJk/pub',
    'https://docs.google.com/document/d/17yLL7B7yRrhV3J9NuiVuac3hNmjeKTVHnqiEa6UQpJk/pub',
  ],
  [
    'https://docs.google.com/document/u/0/d/1bQBxzY1wlBsKFsu5xZniDGjXNU1hg48J_6MvIGy2kCk/edit',
    'https://docs.google.com/document/d/1bQBxzY1wlBsKFsu5xZniDGjXNU1hg48J_6MvIGy2kCk/preview',
  ],
  [
    'https://docs.google.com/document/u/1/d/1_suVZdSI91JimQTsgR3ejRt1HbxOM87Sh1OO2Fou6zM/preview?sle=true',
    'https://docs.google.com/document/d/1_suVZdSI91JimQTsgR3ejRt1HbxOM87Sh1OO2Fou6zM/preview',
  ],
  [
    'https://docs.google.com/document/d/1dpkp6WjVQZfWoh1CaQi3BNFCLf8aTDVW9CHnJmI8snY/pub?embedded=true#heading=h.jgyqn0b2epu7',
    'https://docs.google.com/document/d/1dpkp6WjVQZfWoh1CaQi3BNFCLf8aTDVW9CHnJmI8snY/pub?embedded=true#h.jgyqn0b2epu7',
  ],
  [
    'https://docs.google.com/document/d/1dpkp6WjVQZfWoh1CaQi3BNFCLf8aTDVW9CHnJmI8snY/pub?embedded=true#h.jgyqn0b2epu7',
    'https://docs.google.com/document/d/1dpkp6WjVQZfWoh1CaQi3BNFCLf8aTDVW9CHnJmI8snY/pub?embedded=true#h.jgyqn0b2epu7',
  ],
  [
    'https://docs.google.com/document/d/e/2PACX-1vRM0eCZusGQ8hIwm36PXoIubWG2jp_Xj4Kjz7mdf8uuMfWqVdiZ8D3TghKAQOE2jnAU-bDPict6NzN4/pub#heading=h.abc',
    'https://docs.google.com/document/d/e/2PACX-1vRM0eCZusGQ8hIwm36PXoIubWG2jp_Xj4Kjz7mdf8uuMfWqVdiZ8D3TghKAQOE2jnAU-bDPict6NzN4/pub#h.abc',
  ],
  [
    'https://docs.google.com/document/d/15EP2r3xZrcGa2khuo2NuCRhIESO11LXX4U7U3pf4aYM/edit?usp=sharing&rm=minimal',
    'https://docs.google.com/document/d/15EP2r3xZrcGa2khuo2NuCRhIESO11LXX4U7U3pf4aYM/preview',
  ],
  [
    'https://docs.google.com/document/d/1aAzhE23-epH5l5wPnB1-hcQrhQCkYMbZtx55nEbCnMY/edit?tab=t.0',
    'https://docs.google.com/document/d/1aAzhE23-epH5l5wPnB1-hcQrhQCkYMbZtx55nEbCnMY/preview?tab=t.0',
  ],
  [
    'https://docs.google.com/document/d/15gcrtBykB7BNhRTiq-Yg3xMHu4AOJ94bHEIhn152cgA/?embedded=true',
    'https://docs.google.com/document/d/15gcrtBykB7BNhRTiq-Yg3xMHu4AOJ94bHEIhn152cgA/preview',
  ],
  [
    'https://docs.google.com/a/example.com/document/d/13ZuzQMVth64Ak2_K6UITf6NvmtGETJZQObbaTsHwhAs/edit',
    'https://docs.google.com/document/d/13ZuzQMVth64Ak2_K6UITf6NvmtGETJZQObbaTsHwhAs/preview',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://docs.google.com/document/d/e/2PACX-1vRM0eCZusGQ8hIwm36PXoIubWG2jp_Xj4Kjz7mdf8uuMfWqVdiZ8D3TghKAQOE2jnAU-bDPict6NzN4/pub#h.abc',
    'https://docs.google.com/document/d/e/2PACX-1vRM0eCZusGQ8hIwm36PXoIubWG2jp_Xj4Kjz7mdf8uuMfWqVdiZ8D3TghKAQOE2jnAU-bDPict6NzN4/pub',
  ],
  [
    'https://docs.google.com/document/d/1dpkp6WjVQZfWoh1CaQi3BNFCLf8aTDVW9CHnJmI8snY/pub?embedded=true#h.jgyqn0b2epu7',
    'https://docs.google.com/document/d/1dpkp6WjVQZfWoh1CaQi3BNFCLf8aTDVW9CHnJmI8snY/pub',
  ],
  [
    'https://docs.google.com/document/d/e/2PACX-1vTFVCyuSBO_oiFX_EoEkx9HLbSuWPBaxbQYfKgCNcmRS4MsEmo4YL8K_nm3G6tphPubYB0fgz1bboGN/pub?embedded=true',
    'https://docs.google.com/document/d/e/2PACX-1vTFVCyuSBO_oiFX_EoEkx9HLbSuWPBaxbQYfKgCNcmRS4MsEmo4YL8K_nm3G6tphPubYB0fgz1bboGN/pub',
  ],
  [
    'https://docs.google.com/document/d/13ZuzQMVth64Ak2_K6UITf6NvmtGETJZQObbaTsHwhAs/pub?embedded=true',
    'https://docs.google.com/document/d/13ZuzQMVth64Ak2_K6UITf6NvmtGETJZQObbaTsHwhAs/pub',
  ],
  [
    'https://docs.google.com/document/d/1VEG0aH5kQ19Aq3I0honkir-8m9wTfZoWCyLPMOQIypQ/preview',
    'https://docs.google.com/document/d/1VEG0aH5kQ19Aq3I0honkir-8m9wTfZoWCyLPMOQIypQ/edit',
  ],
]

describe('googledocs', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(googledocs, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(googledocs.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(googledocs, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(googledocs.getPageUrl(value)).toBe(expected)
  })
})
