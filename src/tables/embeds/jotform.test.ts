import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { jotform } from './jotform.js'

const embedCases: Array<EmbedCase> = [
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
  [
    'https://form.jotformpro.com/260493476454061',
    'form',
    { scheme: 'https', host: 'form.jotformpro.com', id: '260493476454061' },
  ],
  [
    'https://form.jotformz.com/260493476454061',
    'form',
    { scheme: 'https', host: 'form.jotformz.com', id: '260493476454061' },
  ],
  [
    'https://form.jotform.ca/260493476454061',
    'form',
    { scheme: 'https', host: 'form.jotform.ca', id: '260493476454061' },
  ],
  [
    'https://secure.jotform.com/form/33636195520858',
    'form',
    { scheme: 'https', host: 'secure.jotform.com', id: '33636195520858' },
  ],
  [
    'https://secure.jotform.co/form/33636195520858',
    'form',
    { scheme: 'https', host: 'secure.jotform.co', id: '33636195520858' },
  ],
  [
    'https://secure.jotform.us/form/33636195520858',
    'form',
    { scheme: 'https', host: 'secure.jotform.us', id: '33636195520858' },
  ],
  [
    'https://secure.jotform.ca/form/33636195520858',
    'form',
    { scheme: 'https', host: 'secure.jotform.ca', id: '33636195520858' },
  ],
  [
    'https://secure.jotform.me/form/33636195520858',
    'form',
    { scheme: 'https', host: 'secure.jotform.me', id: '33636195520858' },
  ],
  [
    'https://secure.jotformeu.com/form/33636195520858',
    'form',
    { scheme: 'https', host: 'secure.jotformeu.com', id: '33636195520858' },
  ],
  [
    'https://secure.jotformpro.com/form/33636195520858',
    'form',
    { scheme: 'https', host: 'secure.jotformpro.com', id: '33636195520858' },
  ],
  [
    'https://secure.jotformz.com/form/33636195520858',
    'form',
    { scheme: 'https', host: 'secure.jotformz.com', id: '33636195520858' },
  ],
  [
    'https://secure.jotform.com/33636195520858',
    'form',
    { scheme: 'https', host: 'secure.jotform.com', id: '33636195520858' },
  ],
  [
    'https://secure.jotform.com/jsform/33636195520858',
    'form',
    { scheme: 'https', host: 'secure.jotform.com', id: '33636195520858' },
  ],
  // Constructed: no real host has a two-label ending, so this pins the any-ending read.
  [
    'https://form.jotform.co.uk/260493476454061',
    'form',
    { scheme: 'https', host: 'form.jotform.co.uk', id: '260493476454061' },
  ],
  [
    'https://eu.jotform.com/form/93085627230355',
    'form',
    { scheme: 'https', host: 'eu.jotform.com', id: '93085627230355' },
  ],
  [
    'https://hipaa.jotform.com/260493476454061',
    'form',
    { scheme: 'https', host: 'hipaa.jotform.com', id: '260493476454061' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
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

const refusedEmbedValues: Array<string> = [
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
  'https://form.jotformfoo.com/260493476454061',
  'https://secure.jotformfoo.com/33636195520858',
  'https://secure.jotform.com/login',
  'https://form.jotform.jotform.com/260493476454061',
  'https://evil.test/260493476454061',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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
  ['https://secure.jotform.co/form/33636195520858', 'https://form.jotform.com/33636195520858'],
  ['https://eu.jotform.com/form/93085627230355', 'https://form.jotform.com/93085627230355'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://jotform.com/form/260493476454061/', 'https://form.jotform.com/260493476454061'],
]

describe('jotform', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(jotform, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(jotform.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(jotform, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(jotform, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(jotform, [value, expected], true)
    })
  })
})
