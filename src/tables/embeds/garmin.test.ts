import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { garmin } from './garmin.js'

const embedCases: Array<EmbedCase> = [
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
  ['https://connect.garmin.com/embed/course/318418135', 'course', { id: '318418135' }],
  ['https://connect.garmin.com/app/embed/course/318418135', 'course', { id: '318418135' }],
  ['https://connect.garmin.com/modern/embed/course/318418135', 'course', { id: '318418135' }],
  ['https://connect.garmin.com/course/embed/318418135', 'course', { id: '318418135' }],
  ['https://connect.garmin.com/app/course/embed/318418135', 'course', { id: '318418135' }],
  ['https://connect.garmin.com/modern/course/embed/291309601', 'course', { id: '291309601' }],
  ['https://connect.garmin.com/app/course/318418135', 'course', { id: '318418135' }],
  ['https://connect.garmin.com/modern/course/318418135', 'course', { id: '318418135' }],
  ['https://connect.garmin.com/course/318418135', 'course', { id: '318418135' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://connect.garmin.com/embed/activity/1393315994/', 'activity', { id: '1393315994' }],
  ['https://connect.garmin.com/embed/course/318418135/', 'course', { id: '318418135' }],
]

const refusedEmbedValues: Array<string> = [
  'https://connect.garmin.com/',
  'https://connect.garmin.com/modern/activity/embed/1393315994/extra',
  'https://connect.garmin.com/course/embed/activity/1393315994',
  'https://connect.garmin.com/EMBED/ACTIVITY/1393315994',
  'https://connect.garmin.com/embed/COURSE/318418135',
  'https://connect.garmin.com/modern/workout/embed/291309601',
  'https://evil.test/embed/activity/1393315994',
  'https://connect.garmin.com.evil.test/embed/activity/1393315994',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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
  [
    'https://connect.garmin.com/modern/course/embed/291309601',
    'https://connect.garmin.com/embed/course/291309601',
  ],
  [
    'https://connect.garmin.com/app/course/318418135',
    'https://connect.garmin.com/embed/course/318418135',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://connect.garmin.com/modern/activity/1393315994/',
    'https://connect.garmin.com/embed/activity/1393315994',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://connect.garmin.com/embed/activity/1393315994',
    'https://connect.garmin.com/app/activity/1393315994',
  ],
  [
    'https://connect.garmin.com/embed/course/318418135',
    'https://connect.garmin.com/app/course/318418135',
  ],
]

describe('garmin', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(garmin, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(garmin.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(garmin, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(garmin.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(garmin, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(garmin, [value, expected], true)
    })
  })
})
