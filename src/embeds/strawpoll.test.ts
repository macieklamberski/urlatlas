import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { strawpoll } from './strawpoll.js'

const playerCases: Array<PlayerCase> = [
  ['https://strawpoll.com/embed/e7ZJaM1BPg3', 'poll', { pollId: 'e7ZJaM1BPg3' }],
  ['https://strawpoll.com/embed/polls/XOgONJpzrn3', 'poll', { pollId: 'XOgONJpzrn3' }],
  ['https://strawpoll.com/e7ZJaM1BPg3', 'poll', { pollId: 'e7ZJaM1BPg3' }],
  ['https://strawpoll.com/embed/zzzzzzzzzzz', 'poll', { pollId: 'zzzzzzzzzzz' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://strawpoll.com/embed/e7ZJaM1BPg3/', 'poll', { pollId: 'e7ZJaM1BPg3' }],
  ['https://www.strawpoll.com/embed/e7ZJaM1BPg3', 'poll', { pollId: 'e7ZJaM1BPg3' }],
]

const refusedPlayerValues: Array<string> = [
  'https://strawpoll.com/EMBED/e7ZJaM1BPg3',
  'https://strawpoll.com/x/embed/e7ZJaM1BPg3',
  'https://strawpoll.com/embed/e7ZJaM1BPg3/results',
  'https://cdn.strawpoll.com/embed/e7ZJaM1BPg3',
  'https://evil.test/embed/e7ZJaM1BPg3',
  'https://strawpoll.com.evil.test/embed/e7ZJaM1BPg3',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://strawpoll.com/embed/polls/1Mnwv2Kwjy7', 'https://strawpoll.com/embed/1Mnwv2Kwjy7'],
  ['https://strawpoll.com/e7ZJaM1BPg3', 'https://strawpoll.com/embed/e7ZJaM1BPg3'],
  [
    'https://strawpoll.com/embed/e7ZJaM1BPg3?utm_source=feed',
    'https://strawpoll.com/embed/e7ZJaM1BPg3',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://www.strawpoll.com/embed/polls/XOgONJpzrn3/', 'https://strawpoll.com/embed/XOgONJpzrn3'],
]

describe('strawpoll', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(strawpoll, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(strawpoll.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(strawpoll, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(strawpoll, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(strawpoll, [value, expected], true)
    })
  })
})
