import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { codepen } from './codepen.js'

const playerCases: Array<PlayerCase> = [
  ['https://codepen.io/argyleink/embed/XJpKqXm', 'pen', { owner: ['argyleink'], id: 'XJpKqXm' }],
  [
    'https://codepen.io/argyleink/embed/preview/XJpKqXm?height=300',
    'pen',
    { owner: ['argyleink'], id: 'XJpKqXm' },
  ],
  ['https://codepen.io/argyleink/pen/XJpKqXm', 'pen', { owner: ['argyleink'], id: 'XJpKqXm' }],
  ['https://codepen.io/API/embed/XJpKqXm', 'pen', { owner: ['API'], id: 'XJpKqXm' }],
  [
    'https://codepen.io/anon/embed/df41d39c06f1b477bd00d57ce9c853ee',
    'pen',
    { owner: ['anon'], id: 'df41d39c06f1b477bd00d57ce9c853ee' },
  ],
  [
    'https://codepen.io/team/keyframers/embed/XJpKqXm',
    'pen',
    { owner: ['team', 'keyframers'], id: 'XJpKqXm' },
  ],
  [
    'https://codepen.io/team/keyframers/pen/XJpKqXm',
    'pen',
    { owner: ['team', 'keyframers'], id: 'XJpKqXm' },
  ],
  [
    'https://codepen.io/editor/CiTA/embed/019dcdfc-1e41-77c8-afdf-810ebc6f2480',
    'pen',
    { owner: ['editor', 'CiTA'], id: '019dcdfc-1e41-77c8-afdf-810ebc6f2480' },
  ],
  [
    'https://codepen.io/editor/sturobson/pen/019f138e-9a52-7a4f-8fe8-39db4b632944',
    'pen',
    { owner: ['editor', 'sturobson'], id: '019f138e-9a52-7a4f-8fe8-39db4b632944' },
  ],
  [
    'https://codepen.io/argyleink/embed/XJpKqXm?key=abc123XYZ',
    'pen',
    { owner: ['argyleink'], id: 'XJpKqXm', key: 'abc123XYZ' },
  ],
  [
    'https://codepen.io/leaverou/embed/OJYzQjN/c8ec7595b68381e99d38441487db546f',
    'pen',
    { owner: ['leaverou'], id: 'OJYzQjN', token: 'c8ec7595b68381e99d38441487db546f' },
  ],
  [
    'https://codepen.io/leaverou/embed/preview/OJYzQjN/c8ec7595b68381e99d38441487db546f',
    'pen',
    { owner: ['leaverou'], id: 'OJYzQjN', token: 'c8ec7595b68381e99d38441487db546f' },
  ],
  [
    'https://codepen.io/leaverou/embed/OJYzQjN?token=c8ec7595b68381e99d38441487db546f',
    'pen',
    { owner: ['leaverou'], id: 'OJYzQjN', token: 'c8ec7595b68381e99d38441487db546f' },
  ],
  [
    'https://codepen.io/leaverou/pen/OJYzQjN/c8ec7595b68381e99d38441487db546f',
    'pen',
    { owner: ['leaverou'], id: 'OJYzQjN', token: 'c8ec7595b68381e99d38441487db546f' },
  ],
  [
    'https://codepen.io/leaverou/pen/OJYzQjN?token=c8ec7595b68381e99d38441487db546f',
    'pen',
    { owner: ['leaverou'], id: 'OJYzQjN', token: 'c8ec7595b68381e99d38441487db546f' },
  ],
  ['https://codepen.io/cpe/embed/prefill', 'pen', { owner: ['cpe'], id: 'prefill' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://codepen.io/wesbos/pen/pFzlJ/', 'pen', { owner: ['wesbos'], id: 'pFzlJ' }],
  ['https://codepen.io/argyleink/EMBED/XJpKqXm', 'pen', { owner: ['argyleink'], id: 'XJpKqXm' }],
  [
    'https://codepen.io/argyleink/pen/XJpKqXm?editors=1010&amp;key=abc123XYZ',
    'pen',
    { owner: ['argyleink'], id: 'XJpKqXm', key: 'abc123XYZ' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://codepen.io/argyleink/embed',
  'https://codepen.io/argyleink/embed/XJpKqXm.mp4',
  'https://codepen.io/argyleink/pen/XJpKqXm.js',
  'https://codepen.io/argyleink',
  'https://codepen.io/argyleink/collection/abcdef',
  'https://www.codepen.io/argyleink/embed/XJpKqXm',
  'https://blog.codepen.io/argyleink/embed/XJpKqXm',
  'https://evil.test/argyleink/embed/XJpKqXm',
  'https://codepen.io.evil.test/argyleink/embed/XJpKqXm',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://codepen.io/argyleink/embed/XJpKqXm?default-tab=css%2Cresult&theme-id=dark',
    'https://codepen.io/argyleink/embed/XJpKqXm',
  ],
  [
    'https://codepen.io/argyleink/embed/preview/XJpKqXm?height=300&slug-hash=XJpKqXm',
    'https://codepen.io/argyleink/embed/XJpKqXm',
  ],
  ['https://codepen.io/sturobson/pen/azpLzvW', 'https://codepen.io/sturobson/embed/azpLzvW'],
  [
    'https://codepen.io/team/keyframers/pen/XJpKqXm',
    'https://codepen.io/team/keyframers/embed/XJpKqXm',
  ],
  [
    'https://codepen.io/editor/sturobson/pen/019f138e-9a52-7a4f-8fe8-39db4b632944',
    'https://codepen.io/editor/sturobson/embed/019f138e-9a52-7a4f-8fe8-39db4b632944',
  ],
  [
    'https://codepen.io/argyleink/pen/XJpKqXm?key=abc123XYZ&height=600',
    'https://codepen.io/argyleink/embed/XJpKqXm?key=abc123XYZ',
  ],
  [
    'https://codepen.io/leaverou/embed/OJYzQjN?token=c8ec7595b68381e99d38441487db546f',
    'https://codepen.io/leaverou/embed/OJYzQjN/c8ec7595b68381e99d38441487db546f',
  ],
  [
    'https://codepen.io/leaverou/embed/preview/OJYzQjN/c8ec7595b68381e99d38441487db546f?default-tab=css%2Cresult',
    'https://codepen.io/leaverou/embed/OJYzQjN/c8ec7595b68381e99d38441487db546f',
  ],
  [
    'http://codepen.io/leaverou/pen/OJYzQjN?token=c8ec7595b68381e99d38441487db546f&key=abc',
    'https://codepen.io/leaverou/embed/OJYzQjN/c8ec7595b68381e99d38441487db546f?key=abc',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://codepen.io/wesbos/Pen/pFzlJ/', 'https://codepen.io/wesbos/embed/pFzlJ'],
]

describe('codepen', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(codepen, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(codepen.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(codepen, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(codepen, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(codepen, [value, expected], true)
    })
  })
})
