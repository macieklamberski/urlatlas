import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { vk } from './vk.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://vk.ru/video_ext.php?oid=-42258342&id=456239658&hash=8cb3638a83a93268',
    'video',
    { oid: '-42258342', id: '456239658', hash: '8cb3638a83a93268' },
  ],
  [
    'https://vk.com/video_ext.php?oid=-42258342&id=456239658&hash=8cb3638a83a93268',
    'video',
    {
      scheme: 'https',
      host: 'vk.com',
      oid: '-42258342',
      id: '456239658',
      hash: '8cb3638a83a93268',
    },
  ],
  [
    'http://vkontakte.ru/video_ext.php?oid=25582471&id=136966218&hash=482381d766b9995d',
    'video',
    {
      scheme: 'http',
      host: 'vkontakte.ru',
      oid: '25582471',
      id: '136966218',
      hash: '482381d766b9995d',
    },
  ],
  [
    'https://vkvideo.ru/video_ext.php?oid=-214899652&id=456246970&hd=1',
    'video',
    { scheme: 'https', host: 'vkvideo.ru', oid: '-214899652', id: '456246970' },
  ],
  [
    'https://vk.ru/video_ext.php?oid=237504171&id=456239204&t=485',
    'video',
    { oid: '237504171', id: '456239204', t: '485' },
  ],
  [
    'https://vk.com/video_embed?oid=-206078025&id=456239342',
    'video',
    { scheme: 'https', host: 'vk.com', oid: '-206078025', id: '456239342' },
  ],
  [
    'https://vkvideo.ru/video-42258342_456239658?list=729f142272f3de38ec&t=1m30s',
    'video',
    { scheme: 'https', host: 'vkvideo.ru', oid: '-42258342', id: '456239658', t: '1m30s' },
  ],
  [
    'https://vkvideo.ru/video123281235_456239021',
    'video',
    { scheme: 'https', host: 'vkvideo.ru', oid: '123281235', id: '456239021' },
  ],
  [
    'https://vk.ru/clip_ext.php?oid=-29605110&id=456249286',
    'clip',
    { oid: '-29605110', id: '456249286' },
  ],
  [
    'https://vk.com/clip_ext.php?oid=-29605110&id=456249286',
    'clip',
    { scheme: 'https', host: 'vk.com', oid: '-29605110', id: '456249286' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://vkvideo.ru/video_ext.php?oid=123281235&amp;id=456239021&amp;hash=723fea439e88f0ae',
    'video',
    {
      scheme: 'https',
      host: 'vkvideo.ru',
      oid: '123281235',
      id: '456239021',
      hash: '723fea439e88f0ae',
    },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://vk.com/video_ext.php?oid=-1',
  'https://vk.com/video_ext.php?oid=../1&id=2',
  'https://vk.ru/video_ext.php?oid=-1&id=../2',
  'https://vk.com/videos-214240511',
  'https://vk.com/video-214240511_456239169/extra',
  'https://vk.com/x/video-214240511_456239169',
  'https://vk.com/wall534385176_47599',
  'https://vk.com/al_video.php?oid=1&id=2',
  'https://vkvideo.ru/video..%2F1_2',
  'https://evil.test/video_ext.php?oid=-42258342&id=456239658',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://vkvideo.ru/video_ext.php?oid=-227210256&id=456239068&hash=84252005194333bb&hd=2&t=14s',
    'https://vk.ru/video_ext.php?oid=-227210256&id=456239068&hash=84252005194333bb&t=14s',
  ],
  [
    'http://vkontakte.ru/video_ext.php?oid=25582471&id=136966218&hash=482381d766b9995d',
    'https://vk.ru/video_ext.php?oid=25582471&id=136966218&hash=482381d766b9995d',
  ],
  [
    'https://vk.com/video_embed?oid=-206078025&id=456239342',
    'https://vk.ru/video_ext.php?oid=-206078025&id=456239342',
  ],
  [
    'https://vk.com/video-42258342_456239658?list=729f142272f3de38ec',
    'https://vk.ru/video_ext.php?oid=-42258342&id=456239658',
  ],
  [
    'https://vkvideo.ru/video-42258342_456239658?list=729f142272f3de38ec&t=1m30s',
    'https://vk.ru/video_ext.php?oid=-42258342&id=456239658&t=1m30s',
  ],
  [
    'https://vk.com/clip_ext.php?oid=-29605110&id=456249286',
    'https://vk.ru/clip_ext.php?oid=-29605110&id=456249286',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://vkvideo.ru/video_ext.php?oid=123281235&amp;id=456239021&amp;hash=723fea439e88f0ae',
    'https://vk.ru/video_ext.php?oid=123281235&id=456239021&hash=723fea439e88f0ae',
  ],
]

describe('vk', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(vk, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(vk.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(vk, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(vk, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(vk, [value, expected], true)
    })
  })
})
