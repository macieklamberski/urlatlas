import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { vk } from './vk.js'

const embedCases: Array<EmbedCase> = [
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
  [
    'https://vk.ru/widget_post.php?owner_id=-211296925&post_id=60&hash=bVYhst3km4JT6iZGIjNrIdnZCDT1',
    'post',
    { ownerId: '-211296925', postId: '60', hash: 'bVYhst3km4JT6iZGIjNrIdnZCDT1' },
  ],
  [
    'https://vk.com/widget_post.php?owner_id=-211296925&post_id=60&hash=bVYhst3km4JT6iZGIjNrIdnZCDT1',
    'post',
    {
      scheme: 'https',
      host: 'vk.com',
      ownerId: '-211296925',
      postId: '60',
      hash: 'bVYhst3km4JT6iZGIjNrIdnZCDT1',
    },
  ],
  [
    'https://vk.ru/widget_playlist.php?oid=-113047006&pid=85410764&hash=c2c936956e79205795',
    'playlist',
    { ownerId: '-113047006', playlistId: '85410764', hash: 'c2c936956e79205795' },
  ],
  [
    'https://vk.ru/widget_podcast.php?episode=-136292562_456240468',
    'podcast',
    { episode: '-136292562_456240468' },
  ],
  [
    'https://vk.ru/al_widget_poll.php?app=6265444&poll_id=279233795_821d0bb875ce1e1ece',
    'poll',
    { pollId: '279233795_821d0bb875ce1e1ece', app: '6265444' },
  ],
  [
    'https://vk.com/video?z=video-42258342_456239658',
    'video',
    { oid: '-42258342', id: '456239658' },
  ],
  [
    'https://vk.com/video?z=video293521921_456239044%2Fpl_cat_updates',
    'video',
    { oid: '293521921', id: '456239044' },
  ],
  [
    'https://vk.com/videos-42258342?z=video-42258342_456239658',
    'video',
    { oid: '-42258342', id: '456239658' },
  ],
  [
    'https://vk.com/videos-110140898?z=video-110140898_456239078%2Fclub110140898%2Fpl_-110140898_-2',
    'video',
    { oid: '-110140898', id: '456239078' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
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

const refusedEmbedValues: Array<string> = [
  'https://vk.com/video_ext.php?oid=-1',
  'https://vk.com/video_ext.php?oid=../1&id=2',
  'https://vk.ru/video_ext.php?oid=-1&id=../2',
  'https://vk.com/videos-214240511',
  'https://vk.com/video-214240511_456239169/extra',
  'https://vk.com/x/video-214240511_456239169',
  'https://vk.com/wall534385176_47599',
  'https://vk.ru/wall-211296925_60',
  'https://vk.ru/widget_post.php?owner_id=-211296925&post_id=60',
  'https://vk.com/al_video.php?oid=1&id=2',
  'https://vkvideo.ru/video..%2F1_2',
  'https://evil.test/video_ext.php?oid=-42258342&id=456239658',
  'https://vk.com/video?z=photo-42258342_456239658',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://vk.com/al_widget_poll.php?app=6265444&poll_id=279233795_821d0bb875ce1e1ece&width=500',
    'https://vk.ru/al_widget_poll.php?poll_id=279233795_821d0bb875ce1e1ece&app=6265444',
  ],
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
  [
    'https://vk.com/video?z=video-42258342_456239658',
    'https://vk.ru/video_ext.php?oid=-42258342&id=456239658',
  ],
  [
    'https://vk.com/videos-110140898?z=video-110140898_456239078%2Fclub110140898%2Fpl_-110140898_-2',
    'https://vk.ru/video_ext.php?oid=-110140898&id=456239078',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://vkvideo.ru/video_ext.php?oid=123281235&amp;id=456239021&amp;hash=723fea439e88f0ae',
    'https://vk.ru/video_ext.php?oid=123281235&id=456239021&hash=723fea439e88f0ae',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://vk.ru/video_ext.php?oid=-42258342&id=456239658&hash=8cb3638a83a93268',
    'https://vkvideo.ru/video-42258342_456239658',
  ],
  [
    'https://vk.ru/clip_ext.php?oid=-214899652&id=456246970',
    'https://vkvideo.ru/clip-214899652_456246970',
  ],
  [
    'https://vk.ru/widget_post.php?owner_id=-1&post_id=340364&hash=abc123',
    'https://vk.ru/wall-1_340364',
  ],
  [
    'https://vk.com/video?z=video-42258342_456239658',
    'https://vkvideo.ru/video-42258342_456239658',
  ],
]

const embedPageReadCases: Array<[string, Record<string, string>]> = [
  ['https://vk.com/video?z=video-42258342_456239658', { oid: '-42258342', id: '456239658' }],
  [
    'https://vk.com/video?z=video293521921_456239044%2Fpl_cat_updates',
    { oid: '293521921', id: '456239044' },
  ],
  [
    'https://vk.com/videos-42258342?z=video-42258342_456239658',
    { oid: '-42258342', id: '456239658' },
  ],
  [
    'https://vk.com/videos-110140898?z=video-110140898_456239078%2Fclub110140898%2Fpl_-110140898_-2',
    { oid: '-110140898', id: '456239078' },
  ],
]

describe('vk', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(vk, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(vk.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(vk, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(vk.getPageUrl(value)).toBe(expected)
  })

  it.each(embedPageReadCases)('should read the page %s', (value, expected) => {
    const read = vk.readPageUrl(value)

    expect(read?.values).toMatchObject(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(vk, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(vk, [value, expected], true)
    })
  })
})
