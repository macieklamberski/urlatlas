import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { learningapps } from './learningapps.js'

const playerCases: Array<PlayerCase> = [
  ['https://learningapps.org/watch?app=12554379', 'exercise', { id: '12554379' }],
  ['https://learningapps.org/watch?app=pg9hvgqr522', 'exercise', { id: 'pg9hvgqr522' }],
  ['https://learningapps.org/watch?app=PWR40FWZN22', 'exercise', { id: 'PWR40FWZN22' }],
  ['https://learningapps.org/watch?v=pnrtbszia17', 'exercise', { id: 'pnrtbszia17' }],
  ['https://learningapps.org/watch?id=pxg4kgd2a23', 'exercise', { id: 'pxg4kgd2a23' }],
  ['https://learningapps.org/show?app=12554379', 'exercise', { id: '12554379' }],
  ['https://learningapps.org/show?id=e1j0yk0c', 'exercise', { id: 'e1j0yk0c' }],
  ['https://learningapps.org/display?v=pg9hvgqr522', 'exercise', { id: 'pg9hvgqr522' }],
  ['https://learningapps.org/view12554379', 'exercise', { id: '12554379' }],
  ['http://LearningApps.org/watch?v=pg9hvgqr522', 'exercise', { id: 'pg9hvgqr522' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://www.learningapps.org/watch?app=12554379', 'exercise', { id: '12554379' }],
  ['https://learningapps.org/WATCH?APP=12554379', 'exercise', { id: '12554379' }],
]

const refusedPlayerValues: Array<string> = [
  'https://learningapps.org/watch?app=../appicons',
  'https://learningapps.org/watch?app=abc%26v%3D1',
  'https://learningapps.org/index.php?app=12554379',
  'https://learningapps.org/appicons/1/12554379.png',
  'https://learningapps.org/12554379',
  'https://evil.test/watch?app=12554379',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://learningapps.org/watch?app=12554379&utm_source=feed',
    'https://learningapps.org/watch?app=12554379',
  ],
  [
    'https://learningapps.org/watch?v=pnrtbszia17',
    'https://learningapps.org/watch?app=pnrtbszia17',
  ],
  [
    'https://LearningApps.org/watch?id=pxg4kgd2a23#?secret=qFkLewnZQq',
    'https://learningapps.org/watch?app=pxg4kgd2a23#?secret=qFkLewnZQq',
  ],
  ['https://learningapps.org/show?id=e1j0yk0c', 'https://learningapps.org/watch?app=e1j0yk0c'],
  [
    'https://learningapps.org/display?v=pg9hvgqr522',
    'https://learningapps.org/watch?app=pg9hvgqr522',
  ],
  ['https://learningapps.org/view12554379', 'https://learningapps.org/watch?app=12554379'],
  ['http://LearningApps.org/watch?v=pg9hvgqr522', 'https://learningapps.org/watch?app=pg9hvgqr522'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.learningapps.org/watch?app=12554379',
    'https://learningapps.org/watch?app=12554379',
  ],
  ['https://learningapps.org/Show/?App=12554379', 'https://learningapps.org/watch?app=12554379'],
]

describe('learningapps', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(learningapps, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(learningapps.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(learningapps, [value, expected], false)
  })

  it.todo('should write the exercise page as the player of its number', () => {
    // `learningapps.org/{number}` is the exercise's page, and plays as `/watch?app={number}`. Only
    // a number names an exercise there, so its row needs its own check and shares the player's
    // main URL. Expected: `https://learningapps.org/watch?app=12554379` for `/12554379`.
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(learningapps, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(learningapps, [value, expected], true)
    })
  })
})
