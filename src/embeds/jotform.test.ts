import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { jotform } from './jotform.js'

const playerCases: Array<PlayerCase> = [
  ['https://form.jotform.com/260493476454061', 'form', { id: '260493476454061' }],
  [
    'https://form.jotform.com/form/260493476454061',
    'form',
    { scheme: 'https', host: 'form.jotform.com', id: '260493476454061' },
  ],
  [
    'https://form.jotformeu.com/jsform/32625826600350',
    'form',
    { scheme: 'https', host: 'form.jotformeu.com', id: '32625826600350' },
  ],
  [
    'https://www.jotform.com/form/260493476454061',
    'form',
    { scheme: 'https', host: 'www.jotform.com', id: '260493476454061' },
  ],
  [
    'http://italian.jotform.com/form/91103559127',
    'form',
    { scheme: 'http', host: 'italian.jotform.com', id: '91103559127' },
  ],
  [
    'https://pci.jotform.com/jsform/253238206727155',
    'form',
    { scheme: 'https', host: 'pci.jotform.com', id: '253238206727155' },
  ],
  [
    'https://form.jotform.co/260493476454061',
    'form',
    { scheme: 'https', host: 'form.jotform.co', id: '260493476454061' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://form.jotform.com/FORM/260493476454061',
    'form',
    { scheme: 'https', host: 'form.jotform.com', id: '260493476454061' },
  ],
  ['https://form.jotform.com/260493476454061/', 'form', { id: '260493476454061' }],
  [
    'https://jotform.com/260493476454061',
    'form',
    { scheme: 'https', host: 'jotform.com', id: '260493476454061' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://form.jotform.com/anaccount/a-form-slug',
  'https://form.jotform.com/260493476454061/edit',
  'https://form.jotform.com/help',
  'https://form.jotform.com/help260493476454061',
  'https://form.jotform.com/260493476454061help',
  'https://form.jotform.com/',
  'https://form.jotform.com/static/feedback2.js',
  'https://form.jotform.com/x/jsform/260493476454061',
  'https://form.jotform.com/jsform/260493476454061/extra',
  'https://files.jotform.com/260493476454061',
  'https://evil.test/260493476454061',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://form.jotform.com/form/260493476454061', 'https://form.jotform.com/260493476454061'],
  [
    'https://form.jotform.com/260493476454061?name=Jane&utm_source=post',
    'https://form.jotform.com/260493476454061?name=Jane&utm_source=post',
  ],
  ['https://form.jotformeu.com/jsform/32625826600350', 'https://form.jotform.com/32625826600350'],
  [
    'https://oembed.jotform.com/212921991643056#?secret=glKLMjyCzY',
    'https://form.jotform.com/212921991643056',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://jotform.com/form/260493476454061/', 'https://form.jotform.com/260493476454061'],
]

describe('jotform', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(jotform, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(jotform.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(jotform, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(jotform, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(jotform, [value, expected], true)
    })
  })
})
