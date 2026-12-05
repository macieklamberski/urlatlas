import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { oneTwoThreeFormBuilder } from './123formbuilder.js'

const playerCases: Array<PlayerCase> = [
  ['https://form.123formbuilder.com/5013627', 'form', { id: '5013627' }],
  [
    'https://www.123formbuilder.com/my-contact-form-4733692.html',
    'form',
    { scheme: 'https', host: 'www.123formbuilder.com', id: '4733692' },
  ],
  [
    'https://form.123formbuilder.com/my-contact-form-4733692.html',
    'form',
    { scheme: 'https', host: 'form.123formbuilder.com', id: '4733692' },
  ],
  [
    'http://www.123contactform.com/my-contact-form-a6441661074-783097.html',
    'form',
    { scheme: 'http', host: 'www.123contactform.com', account: 'a6441661074', id: '783097' },
  ],
  [
    'https://www.123contactform.com/form-783097/',
    'form',
    { scheme: 'https', host: 'www.123contactform.com', id: '783097' },
  ],
  [
    'https://form.123formbuilder.com/embed/4743251.js',
    'form',
    { scheme: 'https', host: 'form.123formbuilder.com', id: '4743251' },
  ],
  [
    'https://www.123contactform.com/embed/3072130.js',
    'form',
    { scheme: 'https', host: 'www.123contactform.com', id: '3072130' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://form.123formbuilder.com/5013627/', 'form', { id: '5013627' }],
  [
    'https://www.123formbuilder.com/MY-CONTACT-FORM-4733692.HTML',
    'form',
    { scheme: 'https', host: 'www.123formbuilder.com', id: '4733692' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://form.123formbuilder.com/notaform',
  'https://form.123formbuilder.com/x/5013627',
  'https://form.123formbuilder.com/5013627/extra',
  'https://www.123formbuilder.com/5013627',
  'https://www.123formbuilder.com/x/my-contact-form-4733692.html',
  'https://www.123formbuilder.com/my-contact-form-4733692.html/extra',
  'https://form.123formbuilder.com/embed/x/embed/5013627.js',
  'https://form.123formbuilder.com/embed/5013627.js/extra',
  'https://evil.test/my-contact-form-4733692.html',
  'https://evil.test/embed/5013627.js',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://form.123formbuilder.com/5013627?utm_source=post&hasEmbedFormStyle=1',
    'https://form.123formbuilder.com/5013627',
  ],
  ['http://form.123formbuilder.com/5013627', 'https://form.123formbuilder.com/5013627'],
  [
    'https://www.123formbuilder.com/my-contact-form-4733692.html',
    'https://form.123formbuilder.com/4733692',
  ],
  [
    'http://www.123contactform.com/my-contact-form-a6441661074-783097.html',
    'https://form.123formbuilder.com/783097',
  ],
  ['https://www.123formbuilder.com/form-5013627/', 'https://form.123formbuilder.com/5013627'],
  [
    'https://form.123formbuilder.com/embed/5944415.js?type=lightbox',
    'https://form.123formbuilder.com/5944415',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://form.123formbuilder.com/5013627/', 'https://form.123formbuilder.com/5013627'],
  [
    'https://www.123formbuilder.com/MY-CONTACT-FORM-4733692.HTML',
    'https://form.123formbuilder.com/4733692',
  ],
]

describe('oneTwoThreeFormBuilder', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(oneTwoThreeFormBuilder, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(oneTwoThreeFormBuilder.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(oneTwoThreeFormBuilder, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(oneTwoThreeFormBuilder, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(oneTwoThreeFormBuilder, [value, expected], true)
    })
  })
})
