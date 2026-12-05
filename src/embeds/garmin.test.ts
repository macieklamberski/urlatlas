import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { garmin } from './garmin.js'

const playerCases: Array<PlayerCase> = [
  ['https://connect.garmin.com/embed/activity/1393315994', 'activity', { id: '1393315994' }],
  ['https://connect.garmin.com/app/embed/activity/1393315994', 'activity', { id: '1393315994' }],
  ['https://connect.garmin.com/modern/embed/activity/1393315994', 'activity', { id: '1393315994' }],
  ['https://connect.garmin.com/activity/embed/581167494', 'activity', { id: '581167494' }],
  ['https://connect.garmin.com/app/activity/embed/1393315994', 'activity', { id: '1393315994' }],
  ['https://connect.garmin.com/modern/activity/embed/1393315994', 'activity', { id: '1393315994' }],
  ['https://connect.garmin.com/app/activity/1393315994', 'activity', { id: '1393315994' }],
  ['https://connect.garmin.com/modern/activity/1393315994', 'activity', { id: '1393315994' }],
  ['https://connect.garmin.com/activity/1393315994', 'activity', { id: '1393315994' }],
  ['https://connect.garmin.com/embed/activity/latest', 'activity', { id: 'latest' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://connect.garmin.com/embed/activity/1393315994/', 'activity', { id: '1393315994' }],
]

const refusedPlayerValues: Array<string> = [
  'https://connect.garmin.com/',
  'https://connect.garmin.com/modern/activity/embed/1393315994/extra',
  'https://connect.garmin.com/course/1393315994',
  'https://connect.garmin.com/course/embed/activity/1393315994',
  'https://connect.garmin.com/EMBED/ACTIVITY/1393315994',
  'https://evil.test/embed/activity/1393315994',
  'https://connect.garmin.com.evil.test/embed/activity/1393315994',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'http://connect.garmin.com:80/activity/embed/581167494',
    'https://connect.garmin.com/embed/activity/581167494',
  ],
  [
    'https://connect.garmin.com/modern/activity/embed/1393315994',
    'https://connect.garmin.com/embed/activity/1393315994',
  ],
  [
    'https://connect.garmin.com/app/activity/1393315994',
    'https://connect.garmin.com/embed/activity/1393315994',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://connect.garmin.com/modern/activity/1393315994/',
    'https://connect.garmin.com/embed/activity/1393315994',
  ],
]

describe('garmin', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(garmin, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(garmin.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(garmin, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(garmin, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(garmin, [value, expected], true)
    })
  })
})
