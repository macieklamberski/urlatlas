import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { acuityscheduling } from './acuityscheduling.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://app.acuityscheduling.com/schedule.php?owner=14276092',
    'scheduler',
    { owner: '14276092' },
  ],
  [
    'https://app.acuityscheduling.com/schedule.php?owner=12572531&appointmentType=1914136',
    'scheduler',
    { owner: '12572531', appointmentType: '1914136' },
  ],
  [
    'https://app.acuityscheduling.com/schedule.php?owner=12493437&calendarID=651411',
    'scheduler',
    { owner: '12493437', calendarID: '651411' },
  ],
  [
    'https://app.acuityscheduling.com/schedule.php?owner=12493437&location=Studio',
    'scheduler',
    { owner: '12493437', location: 'Studio' },
  ],
  [
    'https://app.acuityscheduling.com/schedule.php?owner=13689466&appointmentType=category:Campfire%20Mini%20Sessions',
    'scheduler',
    { owner: '13689466', appointmentType: 'category:Campfire Mini Sessions' },
  ],
  [
    'https://secure.acuityscheduling.com/schedule.php?owner=12572531',
    'scheduler',
    { scheme: 'https', host: 'secure.acuityscheduling.com', owner: '12572531' },
  ],
  [
    'https://acuityscheduling.com/schedule.php?owner=12572531',
    'scheduler',
    { scheme: 'https', host: 'acuityscheduling.com', owner: '12572531' },
  ],
  [
    'https://embed.acuityscheduling.com/embed/button/19367985.js',
    'scheduler',
    { owner: '19367985' },
  ],
  [
    'https://app.squarespacescheduling.com/schedule.php?owner=19367985',
    'scheduler',
    { scheme: 'https', host: 'app.squarespacescheduling.com', owner: '19367985' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://www.acuityscheduling.com/schedule.php?owner=12572531',
    'scheduler',
    { scheme: 'https', host: 'acuityscheduling.com', owner: '12572531' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://app.acuityscheduling.com/schedule.php?appointmentType=28566466',
  'https://app.acuityscheduling.com/catalog.php?owner=14276092',
  'https://embed.acuityscheduling.com/schedule.php?owner=14276092',
  'https://embed.acuityscheduling.com/embed/button/19367985.css',
  'https://embed.acuityscheduling.com/embed/button/19367985.js/extra',
  'https://evil.test/schedule.php?owner=14276092',
  'https://app.acuityscheduling.com.evil.test/schedule.php?owner=14276092',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://app.acuityscheduling.com/schedule.php?owner=13184170&appointmentType=54171635&source=website&ref=embedded_csp&utm_source=post',
    'https://app.acuityscheduling.com/schedule.php?owner=13184170&appointmentType=54171635',
  ],
  [
    'https://app.acuityscheduling.com/schedule.php?owner=12572531&owner=12572531&appointmentType=1914136',
    'https://app.acuityscheduling.com/schedule.php?owner=12572531&appointmentType=1914136',
  ],
  [
    'http://secure.acuityscheduling.com/schedule.php?owner=12572531&calendarID=651411',
    'https://app.acuityscheduling.com/schedule.php?owner=12572531&calendarID=651411',
  ],
  [
    'https://embed.acuityscheduling.com/embed/button/19367985.js',
    'https://app.acuityscheduling.com/schedule.php?owner=19367985',
  ],
  [
    'https://app.squarespacescheduling.com/schedule.php?owner=23693742&appointmentType=26405522&ref=pamelajhobart.com',
    'https://app.acuityscheduling.com/schedule.php?owner=23693742&appointmentType=26405522',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.acuityscheduling.com/schedule.php?owner=12493437&location=Studio',
    'https://app.acuityscheduling.com/schedule.php?owner=12493437&location=Studio',
  ],
]

describe('acuityscheduling', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(acuityscheduling, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(acuityscheduling.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(acuityscheduling, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(acuityscheduling, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(acuityscheduling, [value, expected], true)
    })
  })
})
