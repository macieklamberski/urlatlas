import { describe, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { calendify } from './calendify.js'

const pageCases: Array<PageCase> = [
  [
    'https://calendify.com/@foss_events/events',
    'calendar',
    { username: 'foss_events', calendar: 'events', scheme: 'https' },
  ],
  [
    'https://calendify.com/@foss_events/events/past',
    'calendar',
    { username: 'foss_events', calendar: 'events', scheme: 'https' },
  ],
  [
    'https://calendify.com/@foss_events/events/atom',
    'calendar',
    { username: 'foss_events', calendar: 'events', scheme: 'https' },
  ],
  [
    'https://calendify.com/@foss_events/events/rss',
    'calendar',
    { username: 'foss_events', calendar: 'events', scheme: 'https' },
  ],
  ['https://calendify.com/@foss_events', 'user', { username: 'foss_events', scheme: 'https' }],
  ['https://calendify.com/', 'home', { scheme: 'https' }],
  ['https://calendify.com/event/dz04jX39M3N', 'home', { scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://calendify.com/@CuteCalendar/Seasons',
    'calendar',
    { username: 'cutecalendar', calendar: 'seasons', scheme: 'https' },
  ],
  [
    'https://calendify.com/@foss_events/events/',
    'calendar',
    { username: 'foss_events', calendar: 'events', scheme: 'https' },
  ],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://calendify.com/@foss_events/events/atom', 'https://calendify.com/@foss_events/events'],
  ['https://calendify.com/@foss_events/events/rss', 'https://calendify.com/@foss_events/events'],
  ['https://calendify.com/@foss_events/events/past', 'https://calendify.com/@foss_events/events'],
]

describe('calendify', () => {
  describe('readUrl', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(calendify, [value, key, params], false)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(calendify, [value, key, params], true)
      })
    })
  })

  describe('getMainUrl', () => {
    it.each(pageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainUrl(calendify, [value, expected], false)
    })
  })
})
