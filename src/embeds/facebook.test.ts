import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { facebook } from './facebook.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=10153231379946729',
    'video',
    { videoId: '10153231379946729' },
  ],
  [
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/dale.ghent/videos/1547460739144960/&t=1',
    'video',
    {
      scheme: 'https',
      host: 'www.facebook.com',
      origin: 'https://www.facebook.com',
      page: 'dale.ghent',
      videoId: '1547460739144960',
      t: '1',
    },
  ],
  [
    'https://www.facebook.com/watch/?v=835543906514182',
    'video',
    { scheme: 'https', host: 'www.facebook.com', videoId: '835543906514182' },
  ],
  [
    'https://www.facebook.com/100067727304035/videos/797784661900446/',
    'video',
    {
      scheme: 'https',
      host: 'www.facebook.com',
      page: '100067727304035',
      videoId: '797784661900446',
    },
  ],
  [
    'https://www.facebook.com/video/embed?video_id=835543906514182',
    'video',
    { scheme: 'https', host: 'www.facebook.com', videoId: '835543906514182' },
  ],
  [
    'http://www.facebook.com/v/377994148950512',
    'video',
    { scheme: 'http', host: 'www.facebook.com', videoId: '377994148950512' },
  ],
  [
    'https://www.facebook.com/reel/873906321076441',
    'video',
    { scheme: 'https', host: 'www.facebook.com', videoId: '873906321076441' },
  ],
  [
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/reel/873906321076441/',
    'video',
    {
      scheme: 'https',
      host: 'www.facebook.com',
      origin: 'https://www.facebook.com',
      videoId: '873906321076441',
    },
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/reel/873906321076441',
    'video',
    {
      scheme: 'https',
      host: 'www.facebook.com',
      origin: 'https://www.facebook.com',
      videoId: '873906321076441',
    },
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/BlowflyOfficial/posts/10153426898243990',
    'post',
    { page: 'BlowflyOfficial', postId: '10153426898243990' },
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https://m.facebook.com/BlowflyOfficial/posts/10153426898243990/',
    'post',
    {
      scheme: 'https',
      host: 'www.facebook.com',
      origin: 'https://m.facebook.com',
      page: 'BlowflyOfficial',
      postId: '10153426898243990',
    },
  ],
  [
    'https://www.facebook.com/BlowflyOfficial/posts/10153426898243990:0',
    'post',
    {
      scheme: 'https',
      host: 'www.facebook.com',
      page: 'BlowflyOfficial',
      postId: '10153426898243990:0',
    },
  ],
  [
    'https://www.facebook.com/xyzcontagion/posts/pfbid02XbT4GZsmw5Azhi',
    'post',
    {
      scheme: 'https',
      host: 'www.facebook.com',
      page: 'xyzcontagion',
      postId: 'pfbid02XbT4GZsmw5Azhi',
    },
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/photo/?fbid=317243261734291',
    'photo',
    { photoId: '317243261734291' },
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/photo.php?fbid=2957968630947197%26type=3',
    'photo',
    {
      scheme: 'https',
      host: 'www.facebook.com',
      origin: 'https://www.facebook.com',
      photoId: '2957968630947197',
      type: '3',
    },
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/renodancecompany/photos/317243261734291/?type=1',
    'photo',
    {
      scheme: 'https',
      host: 'www.facebook.com',
      origin: 'https://www.facebook.com',
      page: 'renodancecompany',
      photoId: '317243261734291',
      type: '1',
    },
  ],
  [
    'https://www.facebook.com/photo/?fbid=1234567890&set=a.1',
    'photo',
    { scheme: 'https', host: 'www.facebook.com', photoId: '1234567890' },
  ],
  [
    'https://www.facebook.com/photo.php?fbid=10153504300545348',
    'photo',
    { scheme: 'https', host: 'www.facebook.com', photoId: '10153504300545348' },
  ],
  [
    'https://www.facebook.com/gaslampball/photos/a.10150461997624009.421181/1015/',
    'photo',
    {
      scheme: 'https',
      host: 'www.facebook.com',
      page: 'gaslampball',
      album: 'a.10150461997624009.421181',
      photoId: '1015',
    },
  ],
  [
    'https://www.facebook.com/balloonspider/videos/vb.609918550/10153047276/',
    'video',
    {
      scheme: 'https',
      host: 'www.facebook.com',
      page: 'balloonspider',
      list: 'vb.609918550',
      videoId: '10153047276',
    },
  ],
  [
    'https://www.facebook.com/permalink.php?story_fbid=1643634053798631&id=100044561550831',
    'post',
    {
      scheme: 'https',
      host: 'www.facebook.com',
      page: '100044561550831',
      postId: '1643634053798631',
    },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://www.facebook.com/plugins/video.php?height=314&amp;href=https%3A%2F%2Fwww.facebook.com%2Fnolimitblades%2Fvideos%2F835543906514182%2F&amp;t=0',
    'video',
    {
      scheme: 'https',
      host: 'www.facebook.com',
      origin: 'https://www.facebook.com',
      page: 'nolimitblades',
      videoId: '835543906514182',
      t: '0',
    },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.facebook.com/nasa/videos/',
  'https://www.facebook.com/help/videos/',
  'https://www.facebook.com/watch',
  'https://www.facebook.com/plugins/video.php?href=https://fb.watch/abcDEF123/',
  'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=../etc',
  'https://www.facebook.com/plugins/video.php?href=https://evil.test/watch/?v=123456',
  'https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fx',
  'https://evil.test/watch/?v=835543906514182',
  'https://www.facebook.com/nasa/posts/',
  'https://www.facebook.com/nasa/photos/',
  'https://www.facebook.com/photo.php?fbid=banana',
  'https://www.facebook.com/plugins/post.php?href=https://evil.test/nasa/posts/123',
  'https://www.facebook.com/x/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2FPageName%2Fposts%2F123',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Fnolimitblades%2Fvideos%2F835543906514182%2F&show_text=false&width=560&t=0',
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=835543906514182&t=0',
  ],
  [
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/PageName/videos/123/',
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=123',
  ],
  [
    'https://www.facebook.com/watch/?v=835543906514182',
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=835543906514182',
  ],
  [
    'https://www.facebook.com/nolimitblades/videos/835543906514182',
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=835543906514182',
  ],
  [
    'https://www.facebook.com/video/embed?video_id=835543906514182',
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=835543906514182',
  ],
  [
    'http://www.facebook.com/v/203603585296',
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=203603585296',
  ],
  [
    'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F873906321076441%2F&show_text=false&width=267',
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=873906321076441',
  ],
  [
    'https://www.facebook.com/reel/873906321076441',
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=873906321076441',
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2FBlowflyOfficial%2Fposts%2F10153426898243990%2F&show_text=true&width=500',
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/BlowflyOfficial/posts/10153426898243990',
  ],
  [
    'https://www.facebook.com/BlowflyOfficial/posts/10153426898243990',
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/BlowflyOfficial/posts/10153426898243990',
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/photo.php?fbid=2957968630947197%26type=3',
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/photo/?fbid=2957968630947197',
  ],
  [
    'https://www.facebook.com/renodancecompany/photos/317243261734291/?type=1',
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/photo/?fbid=317243261734291',
  ],
  [
    'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Fnolimitblades%2Fvideos%2Fvb.609918550%2F835543906514182%2F',
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=835543906514182',
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3D1643634053798631%26id%3D100044561550831',
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/100044561550831/posts/1643634053798631',
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fstory.php%3Fstory_fbid%3D1643634053798631%26id%3D100044561550831',
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/100044561550831/posts/1643634053798631',
  ],
  [
    'https://www.facebook.com/v2.5/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2FBlowflyOfficial%2Fposts%2F10153426898243990',
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/BlowflyOfficial/posts/10153426898243990',
  ],
  [
    'https://www.facebook.com/v17.0/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Fwatch%2F%3Fv%3D873906321076441',
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=873906321076441',
  ],
  [
    'https://www.facebook.com/v17.0/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fphoto.php%3Ffbid%3D317243261734291',
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/photo/?fbid=317243261734291',
  ],
]

describe('facebook', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(facebook, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(facebook.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(facebook, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(facebook, [value, key, params], true)
    })
  })
})
