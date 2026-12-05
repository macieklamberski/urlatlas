import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { vimeo } from './vimeo.js'

const playerCases: Array<PlayerCase> = [
  ['https://player.vimeo.com/video/76979871', 'video', { id: '76979871' }],
  [
    'https://player.vimeo.com/video/76979871?h=a52724358e',
    'video',
    { id: '76979871', h: 'a52724358e' },
  ],
  ['https://player.vimeo.com/video/76979871?loop=1', 'video', { id: '76979871', loop: '1' }],
  ['https://player2.vimeo.com/video/242463839', 'video', { id: '242463839' }],
  ['https://vimeo.com/76979871', 'video', { id: '76979871' }],
  ['https://vimeo.com/76979871/a52724358e', 'video', { id: '76979871', h: 'a52724358e' }],
  [
    'https://vimeo.com/channels/documentaryfilm/623446741',
    'video',
    { channel: 'documentaryfilm', id: '623446741' },
  ],
  [
    'https://vimeo.com/groups/motion/videos/1249905592',
    'video',
    { group: 'motion', id: '1249905592' },
  ],
  [
    'https://vimeo.com/showcase/5371408/video/489814615',
    'video',
    { showcaseId: '5371408', id: '489814615' },
  ],
  [
    'https://vimeo.com/album/5371408/video/489814615',
    'video',
    { showcaseId: '5371408', id: '489814615' },
  ],
  ['http://vimeo.com/moogaloop.swf?clip_id=76979871', 'video', { id: '76979871' }],
  [
    'http://vimeo.com/moogaloop.swf?clip_id=76979871&force_embed=1&server=vimeo.com&color=00adef',
    'video',
    { id: '76979871' },
  ],
  ['https://vimeo.com/showcase/5371408/embed', 'showcase', { showcaseId: '5371408' }],
  ['https://vimeo.com/showcase/5371408', 'showcase', { showcaseId: '5371408' }],
  ['https://vimeo.com/album/5371408/embed', 'showcase', { showcaseId: '5371408' }],
  ['https://vimeo.com/album/5371408', 'showcase', { showcaseId: '5371408' }],
  ['https://vimeo.com/event/4250496/embed', 'event', { eventId: '4250496' }],
  ['https://vimeo.com/event/4250496', 'event', { eventId: '4250496' }],
  ['https://vimeo.com/event/4250496/embed/interaction', 'event', { eventId: '4250496' }],
  [
    'https://vimeo.com/event/4936964/embed/8e4964f838',
    'event',
    { eventId: '4936964', h: '8e4964f838' },
  ],
  ['https://vimeo.com/event/4936964/8e4964f838', 'event', { eventId: '4936964', h: '8e4964f838' }],
  [
    'https://vimeo.com/event/4936964/embed/8e4964f838/interaction',
    'event',
    { eventId: '4936964', h: '8e4964f838' },
  ],
  ['https://player.vimeo.com/event/4250496', 'event', { eventId: '4250496' }],
  [
    'https://vimeo.com/user170863801/review/76979871/a52724358e',
    'video',
    { user: 'user170863801', id: '76979871', h: 'a52724358e' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://www.vimeo.com/76979871', 'video', { id: '76979871' }],
  ['https://vimeo.com/76979871/', 'video', { id: '76979871' }],
  ['https://player.vimeo.com/video/76979871/', 'video', { id: '76979871' }],
  ['https://vimeo.com/showcase/5371408/', 'showcase', { showcaseId: '5371408' }],
  ['https://vimeo.com/event/4250496/embed/', 'event', { eventId: '4250496' }],
  [
    'http://www.vimeo.com/moogaloop.swf?clip_id=8944133&server=www.vimeo.com',
    'video',
    { id: '8944133' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://vimeo.com/channels/927',
  'https://vimeo.com/groups/195',
  'https://vimeo.com/ondemand/20704',
  'https://vimeo.com/users/152184',
  'https://vimeo.com/manage/videos/76979871',
  'https://vimeo.com/search/76979871',
  'https://vimeo.com/watch/76979871',
  'https://vimeo.com/user/profile',
  'https://vimeo.com/event/22567/chat',
  'https://vimeo.com/event/6084402/embed/schedule',
  'https://vimeo.com/showcase/highlights',
  'https://vimeo.com/76979871/a52724358e%3f',
  'https://vimeo.com/user170863801/review/76979871',
  'https://evil.test/76979871',
  'http://vimeo.com/moogaloop.swf?server=vimeo.com',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://vimeo.com/76979871', 'https://player.vimeo.com/video/76979871'],
  ['https://vimeo.com/76979871/a52724358e', 'https://player.vimeo.com/video/76979871?h=a52724358e'],
  [
    'https://player.vimeo.com/video/76979871?loop=1&color=ff0000',
    'https://player.vimeo.com/video/76979871?loop=1',
  ],
  [
    'https://player.vimeo.com/video/76979871?utm_source=feed',
    'https://player.vimeo.com/video/76979871',
  ],
  ['https://player.vimeo.com/video/39880751#t=64', 'https://player.vimeo.com/video/39880751#t=64'],
  ['https://player2.vimeo.com/video/242463839', 'https://player.vimeo.com/video/242463839'],
  [
    'https://vimeo.com/channels/documentaryfilm/623446741',
    'https://player.vimeo.com/video/623446741',
  ],
  [
    'https://vimeo.com/groups/motion/videos/1249905592',
    'https://player.vimeo.com/video/1249905592',
  ],
  ['https://vimeo.com/album/5371408/video/489814615', 'https://player.vimeo.com/video/489814615'],
  [
    'http://vimeo.com/moogaloop.swf?clip_id=76979871&force_embed=1&server=vimeo.com&color=00adef',
    'https://player.vimeo.com/video/76979871',
  ],
  ['https://vimeo.com/album/5371408', 'https://vimeo.com/showcase/5371408/embed'],
  ['https://vimeo.com/showcase/5371408', 'https://vimeo.com/showcase/5371408/embed'],
  ['https://vimeo.com/event/4250496', 'https://vimeo.com/event/4250496/embed'],
  ['https://vimeo.com/event/4250496/embed/interaction', 'https://vimeo.com/event/4250496/embed'],
  [
    'https://vimeo.com/event/3403179/embed?dnt=true&utm_source=newsletter',
    'https://vimeo.com/event/3403179/embed',
  ],
  [
    'https://vimeo.com/event/4936964/8e4964f838',
    'https://vimeo.com/event/4936964/embed/8e4964f838',
  ],
  [
    'https://vimeo.com/event/6069361/embed/26ae1fa0b6/interaction',
    'https://vimeo.com/event/6069361/embed/26ae1fa0b6',
  ],
  ['https://player.vimeo.com/event/4250496', 'https://vimeo.com/event/4250496/embed'],
  [
    'https://vimeo.com/user170863801/review/76979871/a52724358e',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://www.vimeo.com/76979871', 'https://player.vimeo.com/video/76979871'],
  ['https://vimeo.com/76979871/', 'https://player.vimeo.com/video/76979871'],
  [
    'http://www.vimeo.com/moogaloop.swf?clip_id=8944133&server=www.vimeo.com',
    'https://player.vimeo.com/video/8944133',
  ],
]

describe('vimeo', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(vimeo, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(vimeo.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(vimeo, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(vimeo, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(vimeo, [value, expected], true)
    })
  })
})
