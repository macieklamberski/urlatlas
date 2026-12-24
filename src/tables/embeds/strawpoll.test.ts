import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { strawpoll } from './strawpoll.js'

const embedCases: Array<EmbedCase> = [
  ['https://strawpoll.com/embed/e7ZJaM1BPg3', 'poll', { pollId: 'e7ZJaM1BPg3' }],
  ['https://strawpoll.com/embed/polls/XOgONJpzrn3', 'poll', { pollId: 'XOgONJpzrn3' }],
  ['https://strawpoll.com/e7ZJaM1BPg3', 'poll', { pollId: 'e7ZJaM1BPg3' }],
  ['https://strawpoll.com/embed/zzzzzzzzzzz', 'poll', { pollId: 'zzzzzzzzzzz' }],
  ['https://strawpoll.com/polls/kjn18aPvJyQ', 'poll', { pollId: 'kjn18aPvJyQ' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://strawpoll.com/embed/e7ZJaM1BPg3/', 'poll', { pollId: 'e7ZJaM1BPg3' }],
  ['https://www.strawpoll.com/embed/e7ZJaM1BPg3', 'poll', { pollId: 'e7ZJaM1BPg3' }],
]

const refusedEmbedValues: Array<string> = [
  'https://strawpoll.com/EMBED/e7ZJaM1BPg3',
  'https://strawpoll.com/x/embed/e7ZJaM1BPg3',
  'https://strawpoll.com/embed/e7ZJaM1BPg3/results',
  'https://cdn.strawpoll.com/embed/e7ZJaM1BPg3',
  'https://evil.test/embed/e7ZJaM1BPg3',
  'https://strawpoll.com.evil.test/embed/e7ZJaM1BPg3',
  'https://strawpoll.com/polls/kjn18aPvJyQ/results',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://strawpoll.com/embed/polls/1Mnwv2Kwjy7', 'https://strawpoll.com/embed/1Mnwv2Kwjy7'],
  ['https://strawpoll.com/e7ZJaM1BPg3', 'https://strawpoll.com/embed/e7ZJaM1BPg3'],
  [
    'https://strawpoll.com/embed/e7ZJaM1BPg3?utm_source=feed',
    'https://strawpoll.com/embed/e7ZJaM1BPg3',
  ],
  ['https://strawpoll.com/polls/kjn18aPvJyQ', 'https://strawpoll.com/embed/kjn18aPvJyQ'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.strawpoll.com/embed/polls/XOgONJpzrn3/', 'https://strawpoll.com/embed/XOgONJpzrn3'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://strawpoll.com/embed/e7ZJaM1BPg3', 'https://strawpoll.com/e7ZJaM1BPg3'],
  ['https://strawpoll.com/embed/polls/XOgONJpzrn3', 'https://strawpoll.com/XOgONJpzrn3'],
]

describe('strawpoll', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(strawpoll, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(strawpoll.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(strawpoll, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(strawpoll.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(strawpoll, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(strawpoll, [value, expected], true)
    })
  })
})
