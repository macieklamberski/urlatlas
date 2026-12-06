import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { mailru } from './mailru.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://my.mail.ru/mail/gsavinich/video/embed/10/44',
    'video',
    { type: 'mail', user: 'gsavinich', album: '10', counter: '44' },
  ],
  [
    'https://my.mail.ru/mail/gsavinich/video/10/44.html',
    'video',
    { type: 'mail', user: 'gsavinich', album: '10', counter: '44' },
  ],
  [
    'https://my.mail.ru/community/russkij.medved/video/embed/_groupvideo/8250',
    'video',
    { type: 'community', user: 'russkij.medved', album: '_groupvideo', counter: '8250' },
  ],
  [
    'https://videoapi.my.mail.ru/videos/embed/mail/eduspb.com/_myvideo/248.html',
    'video',
    { type: 'mail', user: 'eduspb.com', album: '_myvideo', counter: '248' },
  ],
  [
    'http://api.video.mail.ru/videos/embed/corp/hitech/news_hi-tech_mail_ru/1263.html',
    'video',
    { type: 'corp', user: 'hitech', album: 'news_hi-tech_mail_ru', counter: '1263' },
  ],
  [
    'http://img.mail.ru/r/video2/uvpv3.swf?2&movieSrc=mail/anizm.com/4418/4427',
    'video',
    {
      scheme: 'http',
      host: 'img.mail.ru',
      player: 'uvpv3',
      type: 'mail',
      user: 'anizm.com',
      album: '4418',
      counter: '4427',
    },
  ],
  [
    'http://img.mail.ru/r/video2/player_v2.swf?par=http://content.video.mail.ru/mail/gsavinich/10/$44$0$143',
    'video',
    {
      scheme: 'http',
      host: 'img.mail.ru',
      player: 'player_v2',
      parOrigin: 'http://content.video.mail.ru',
      type: 'mail',
      user: 'gsavinich',
      album: '10',
      counter: '44',
      duration: '143',
    },
  ],
  [
    'http://img.mail.ru/r/video/player_full_size.swf?par=http://video.mail.ru/mail/vi-talik/kazantip-2006/$262$0$348',
    'video',
    {
      scheme: 'http',
      host: 'img.mail.ru',
      player: 'player_full_size',
      parOrigin: 'http://video.mail.ru',
      type: 'mail',
      user: 'vi-talik',
      album: 'kazantip-2006',
      counter: '262',
      duration: '348',
    },
  ],
  ['https://my.mail.ru/video/embed/253943806846567285', 'video', { videoId: '253943806846567285' }],
  ['https://my.mail.ru/video/embed/-16643191545523102', 'video', { videoId: '-16643191545523102' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://my.mail.ru/mail/gsavinich/video/embed/10/44/',
    'video',
    { type: 'mail', user: 'gsavinich', album: '10', counter: '44' },
  ],
  [
    'https://www.my.mail.ru/video/embed/253943806846567285',
    'video',
    { videoId: '253943806846567285' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://my.mail.ru/video/embed/latest',
  'https://my.mail.ru/video/embed/..%2Fx',
  'https://my.mail.ru/video/embed/253943806846567285/extra',
  'https://my.mail.ru/x/video/embed/253943806846567285',
  'https://my.mail.ru/mail/a%2Fb/video/embed/_myvideo/248',
  'https://my.mail.ru/mail/anizm.com/video/embed/4418/4427%3Fx',
  'https://my.mail.ru/mail/shels_1991/video/embed/20/885/extra',
  'https://my.mail.ru/MAIL/gsavinich/VIDEO/EMBED/10/44',
  'https://videoapi.my.mail.ru/videos/embed/mail/eduspb.com/list.html',
  'http://img.mail.ru/r/banners/promo.swf?movieSrc=mail/anizm.com/4418/4427',
  'http://img.mail.ru/r/video2/uvpv3.swf?3',
  'http://img.mail.ru/r/video2/uvpv3.swf?2&movieSrc=mail/anizm.com/44/18/4427',
  'http://img.mail.ru/r/video2/player_v2.swf?par=http://content.video.mail.ru/mail/gsavinich/10/44',
  'http://img.mail.ru/r/video2/player_v2.swf?par=http://evil.test/mail/gsavinich/10/$44$0$143',
  'https://my2.imgsmail.ru/mail/gsavinich/video/embed/10/44',
  'http://video.mail.ru/catalog/tour/',
  'https://evil.test/video/embed/253943806846567285',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://my.mail.ru/mail/gsavinich/video/10/44.html',
    'https://my.mail.ru/mail/gsavinich/video/embed/10/44',
  ],
  [
    'http://api.video.mail.ru/videos/embed/corp/lady/86/753.html',
    'https://my.mail.ru/corp/lady/video/embed/86/753',
  ],
  [
    'http://img.mail.ru/r/video2/uvpv3.swf?2&movieSrc=mail/anizm.com/4418/4427&autoplay=0',
    'https://my.mail.ru/mail/anizm.com/video/embed/4418/4427',
  ],
  [
    'http://my2.imgsmail.ru/r/video2/uvpv3.swf?movieSrc=mail/gsavinich/10/44',
    'https://my.mail.ru/mail/gsavinich/video/embed/10/44',
  ],
  [
    'http://img.mail.ru/r/video2/player_v2.swf?par=http://content.video.mail.ru/mail/pavelbazhenov/84/%2485%240%2451',
    'https://my.mail.ru/mail/pavelbazhenov/video/embed/84/85',
  ],
  [
    'http://my.mail.ru/video/embed/253943806846567285',
    'https://my.mail.ru/video/embed/253943806846567285',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.my.mail.ru/mail/gsavinich/video/embed/10/44/',
    'https://my.mail.ru/mail/gsavinich/video/embed/10/44',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://my.mail.ru/corp/lady/video/embed/86/753',
    'https://my.mail.ru/corp/lady/video/86/753.html',
  ],
]

describe('mailru', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(mailru, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(mailru.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(mailru, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(mailru.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(mailru, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(mailru, [value, expected], true)
    })
  })
})
