import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { blogger } from './blogger.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://www.blogger.com/video.g?token=AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
    'video',
    {
      token:
        'AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
    },
  ],
  [
    'https://draft.blogger.com/video.g?token=AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
    'video',
    {
      host: 'draft.blogger.com',
      token:
        'AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
      scheme: 'https',
    },
  ],
  [
    'https://blogger.com/video.g?token=AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
    'video',
    {
      host: 'blogger.com',
      token:
        'AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
      scheme: 'https',
    },
  ],
  ['https://www.blogger.com/video.g?token=AD6v%26x', 'video', { token: 'AD6v&x' }],
]

const refusedEmbedValues: Array<string> = [
  'https://www.blogger.com/video.g?token=',
  'https://www.blogger.com/video.g',
  'https://www.blogger.com/blogger.g?blogID=123',
  'https://www.blogger.com/share-post.g?token=AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
  'https://beta.blogger.com/video.g?token=AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
  'https://example.com/video.g?token=AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://draft.blogger.com/video.g?token=AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
    'https://www.blogger.com/video.g?token=AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
  ],
  [
    'http://blogger.com/video.g?token=AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
    'https://www.blogger.com/video.g?token=AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
  ],
  [
    'https://www.blogger.com/video.g?token=AD6v%26x',
    'https://www.blogger.com/video.g?token=AD6v%26x',
  ],
]

describe('blogger', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(blogger, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(blogger.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(blogger, [value, expected], false)
  })
})
