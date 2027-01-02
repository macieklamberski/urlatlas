import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { photo35 } from './photo35.js'

const pageCases: Array<PageCase> = [
  ['https://35photo.pro/', 'home', {}],
  ['https://35photo.pro/serduk/', 'user', { username: 'serduk' }],
  ['https://35photo.pro/serduk/albums/', 'user', { host: '35photo.pro', username: 'serduk' }],
  ['https://35photo.pro/rss/user_30370.xml', 'home', { host: '35photo.pro', userId: '30370' }],
  ['https://35photo.pro/community_768/', 'community', { communityId: '768' }],
  [
    'https://35photo.pro/community_768/list_2/',
    'community',
    { host: '35photo.pro', communityId: '768' },
  ],
  [
    'https://35photo.pro/rss/community_768.xml',
    'community',
    { host: '35photo.pro', communityId: '768' },
  ],
  ['https://35photo.pro/rating/photo_day/', 'photo-of-the-day', {}],
  ['https://35photo.pro/rss/photo_day.xml', 'photo-of-the-day', { host: '35photo.pro' }],
  ['https://35photo.pro/rating/photo_day/list_2/', 'photo-of-the-day', { host: '35photo.pro' }],
  ['https://35photo.pro/new/', 'new-photos', {}],
  ['https://35photo.pro/new/list_2/', 'new-photos', { host: '35photo.pro' }],
  ['https://35photo.pro/rss/photo_new.xml', 'new-photos', { host: '35photo.pro' }],
  ['https://35photo.pro/rss/', 'new-photos', { host: '35photo.pro' }],
  ['https://35photo.ru/', 'home', { host: '35photo.ru' }],
  ['https://35photo.ru/serduk/', 'user', { host: '35photo.ru', username: 'serduk' }],
  ['https://en.35photo.pro/serduk/', 'user', { host: 'en.35photo.pro', username: 'serduk' }],
  ['https://ru.35photo.pro/serduk/', 'user', { host: 'ru.35photo.pro', username: 'serduk' }],
  ['https://en.35photo.ru/serduk/', 'user', { host: 'en.35photo.ru', username: 'serduk' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.35photo.pro/serduk/', 'user', { username: 'serduk' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://35photo.pro/rss/user_30370.xml', 'https://35photo.pro/'],
  ['https://35photo.pro/serduk/albums/', 'https://35photo.pro/serduk/'],
  ['https://35photo.pro/community_768/list_2/', 'https://35photo.pro/community_768/'],
  ['https://35photo.pro/rss/photo_day.xml', 'https://35photo.pro/rating/photo_day/'],
  ['https://35photo.pro/rss/', 'https://35photo.pro/new/'],
  ['https://35photo.ru/', 'https://35photo.pro/'],
  ['https://35photo.ru/serduk/', 'https://35photo.pro/serduk/'],
  ['https://ru.35photo.pro/community_768/', 'https://35photo.pro/community_768/'],
]

describe('photo35', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(photo35, [value, key, params], false)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(photo35, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(photo35.getMainUrl(value)).toBe(expected)
  })
})
