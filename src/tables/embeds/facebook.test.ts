import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { facebook } from './facebook.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=10153231379946729',
    'video',
    { videoId: '10153231379946729' },
  ],
  [
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/dale.ghent/videos/1547460739144960/&t=1',
    'video',
    {
      t: '1',
      host: 'www.facebook.com',
      page: 'dale.ghent',
      videoId: '1547460739144960',
      scheme: 'https',
    },
  ],
  ['https://www.facebook.com/watch/?v=835543906514182', 'video', { videoId: '835543906514182' }],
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
    { host: 'www.facebook.com', videoId: '873906321076441', scheme: 'https' },
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/reel/873906321076441',
    'video',
    { host: 'www.facebook.com', videoId: '873906321076441', scheme: 'https' },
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
      host: 'm.facebook.com',
      page: 'BlowflyOfficial',
      postId: '10153426898243990',
      scheme: 'https',
    },
  ],
  [
    'https://www.facebook.com/BlowflyOfficial/posts/10153426898243990:0',
    'post',
    { page: 'BlowflyOfficial', postId: '10153426898243990:0' },
  ],
  [
    'https://www.facebook.com/xyzcontagion/posts/pfbid02XbT4GZsmw5Azhi',
    'post',
    { page: 'xyzcontagion', postId: 'pfbid02XbT4GZsmw5Azhi' },
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/photo/?fbid=317243261734291',
    'photo',
    { photoId: '317243261734291' },
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/photo.php?fbid=2957968630947197%26type=3',
    'photo',
    { host: 'www.facebook.com', photoId: '2957968630947197', type: '3', scheme: 'https' },
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/renodancecompany/photos/317243261734291/?type=1',
    'photo',
    {
      host: 'www.facebook.com',
      page: 'renodancecompany',
      photoId: '317243261734291',
      type: '1',
      scheme: 'https',
    },
  ],
  ['https://www.facebook.com/photo/?fbid=1234567890&set=a.1', 'photo', { photoId: '1234567890' }],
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
    'https://www.facebook.com/100011095422941/videos/682777838768724/UzpfSTEwMDAyODQzOTUyOTQyMDoyNjgxOTk2NDM4MjAzNTM/',
    'video',
    {
      scheme: 'https',
      host: 'www.facebook.com',
      page: '100011095422941',
      videoId: '682777838768724',
      token: 'UzpfSTEwMDAyODQzOTUyOTQyMDoyNjgxOTk2NDM4MjAzNTM',
    },
  ],
  [
    'https://www.facebook.com/video.php?v=366758813520009',
    'video',
    { scheme: 'https', host: 'www.facebook.com', videoId: '366758813520009' },
  ],
  [
    'https://www.facebook.com/photo.php?v=710919938960638&set=vb.174516135934357&type=2&theater',
    'video',
    { scheme: 'https', host: 'www.facebook.com', videoId: '710919938960638' },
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
  [
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/media/set/?set=a.2806564776100939%26type=3',
    'album',
    { albumId: '2806564776100939' },
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/media/set/?set=a.1358427874173850.1073741954.492122960804350%26type=3',
    'album',
    {
      scheme: 'https',
      host: 'www.facebook.com',
      albumId: '1358427874173850',
      albumTail: '1073741954.492122960804350',
    },
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/media/set/?set=oa.2066194450675973',
    'album',
    { setId: 'oa.2066194450675973' },
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/media/set/?set=ms.c.eJxFkskNRDEIQzsasS~;9Nzb6WJDrkzHGCTNTGkWKuSbljz~_grf2BUl9A6VkpRAtMPsBxioZHnocZFLrAeUzlAWsWsgoAI2J46Fv7KVz1FD6K6AUsAHKmiM6~_iuQvB~_ltyVmrETsSOjledPRRr48kAFvANMf1UxgUdMFignndSGLkKhR4VN5IT9KqBYpO9bbIJHU~_gMbqNSaIbi8YPF5SaXjwbjG0rudReFvZt63GM5geCIDrQwmmd5z6ALr~;UchRl6NxPt~;5Nsdp5x8IN4TV.bps.a.1110738912453883',
    'album',
    {
      setId:
        'ms.c.eJxFkskNRDEIQzsasS~;9Nzb6WJDrkzHGCTNTGkWKuSbljz~_grf2BUl9A6VkpRAtMPsBxioZHnocZFLrAeUzlAWsWsgoAI2J46Fv7KVz1FD6K6AUsAHKmiM6~_iuQvB~_ltyVmrETsSOjledPRRr48kAFvANMf1UxgUdMFignndSGLkKhR4VN5IT9KqBYpO9bbIJHU~_gMbqNSaIbi8YPF5SaXjwbjG0rudReFvZt63GM5geCIDrQwmmd5z6ALr~;UchRl6NxPt~;5Nsdp5x8IN4TV.bps.a.1110738912453883',
    },
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https://business.facebook.com/media/set/?set=a.3394542933941173',
    'album',
    { scheme: 'https', host: 'business.facebook.com', albumId: '3394542933941173' },
  ],
  [
    'https://m.facebook.com/media/set/?set=a.580750605447666&s=12',
    'album',
    { scheme: 'https', host: 'm.facebook.com', albumId: '580750605447666' },
  ],
  [
    'https://www.facebook.com/media/set/?set=ms.c.eJxFVVmSBTEIutFU3PX~_F5tqfCG~;lBIE21aLkFKTFtPK~_FMAYsdrJswuEA3gsMJdPFM6WSGoEL3AgMOLHJloSb9ALUeQYwoAn9Xj4Ii5gKzSpo7WD2hxVjQ4qEM1wGH9A2xJ7ZEahnO9pKH5kXqdC5gDSJJ6fK8c6jA5S0rpPlDqdYHYlrotmnDMzyUNtw8QPSSNjyNbfkCliGdEXummCtLTJE3omGJFgYMtWmshpzWzrTACDSDomPsCV6kFlJrQoLBPWFURWAudFemoyBt2FMY~;w~;ErUBE0qHKVXg5twbTOWToXYPq7dMaliwZw~_gEr7EmfQgWF5VHo0CYAC63vsynb4rfFNpehyanLwVwssYU6zShno7zZJoaL5HBW4JgXQyFbbWa7y59c~;i~_4r8WVpNggE74y6jU99YAC8MbXXukMe5DLGBdmsNrBHfOTqNCrw2X9kDtLradJT13WD79An~;l0dJBDz1bc5NKwdMcOK1YYj5LbgbA3y26y0UK3ffbp2G9O347NfkDJ4XxQQZM9cD~;0DIH1w9iCSxfNS5euq~_MBu1IM22ul65VeZfBjDi1sBMXPozbsYNh2dvn5IWfss~;w82g5aDi0s~_CFNP2pnkTvLd~_m~;Z5~;S3pbiJu~_uJ3fdB~_ci3mE7iMH5Sq5jRsdCFKQhBAoWCmdJXJhkLm0Y7v1Oss5W8MvWJXWezz0oL~_waHKWw63pDRzd1tKzJ~;J20bsthUC4wSPnNwdMeTiuKA9tl~;zvcgoo~-.bps.a.2355171224799541',
    'album',
    {
      setId:
        'ms.c.eJxFVVmSBTEIutFU3PX~_F5tqfCG~;lBIE21aLkFKTFtPK~_FMAYsdrJswuEA3gsMJdPFM6WSGoEL3AgMOLHJloSb9ALUeQYwoAn9Xj4Ii5gKzSpo7WD2hxVjQ4qEM1wGH9A2xJ7ZEahnO9pKH5kXqdC5gDSJJ6fK8c6jA5S0rpPlDqdYHYlrotmnDMzyUNtw8QPSSNjyNbfkCliGdEXummCtLTJE3omGJFgYMtWmshpzWzrTACDSDomPsCV6kFlJrQoLBPWFURWAudFemoyBt2FMY~;w~;ErUBE0qHKVXg5twbTOWToXYPq7dMaliwZw~_gEr7EmfQgWF5VHo0CYAC63vsynb4rfFNpehyanLwVwssYU6zShno7zZJoaL5HBW4JgXQyFbbWa7y59c~;i~_4r8WVpNggE74y6jU99YAC8MbXXukMe5DLGBdmsNrBHfOTqNCrw2X9kDtLradJT13WD79An~;l0dJBDz1bc5NKwdMcOK1YYj5LbgbA3y26y0UK3ffbp2G9O347NfkDJ4XxQQZM9cD~;0DIH1w9iCSxfNS5euq~_MBu1IM22ul65VeZfBjDi1sBMXPozbsYNh2dvn5IWfss~;w82g5aDi0s~_CFNP2pnkTvLd~_m~;Z5~;S3pbiJu~_uJ3fdB~_ci3mE7iMH5Sq5jRsdCFKQhBAoWCmdJXJhkLm0Y7v1Oss5W8MvWJXWezz0oL~_waHKWw63pDRzd1tKzJ~;J20bsthUC4wSPnNwdMeTiuKA9tl~;zvcgoo~-.bps.a.2355171224799541',
    },
  ],
  [
    'https://www.facebook.com/media/set/?set=a.380805445739255.1073741836.1619878442876...]]',
    'album',
    {
      scheme: 'https',
      host: 'www.facebook.com',
      albumId: '380805445739255',
      albumTail: '1073741836.1619878442876...]]',
    },
  ],
  [
    'https://www.facebook.com/media/set/?set=a.10150461997624009.421181',
    'album',
    {
      scheme: 'https',
      host: 'www.facebook.com',
      albumId: '10150461997624009',
      albumTail: '421181',
    },
  ],
  [
    'https://www.facebook.com/pg/Reebok.Taiwan/photos/?tab=album&album_id=2253475038016345',
    'album',
    {
      scheme: 'https',
      host: 'www.facebook.com',
      page: 'Reebok.Taiwan',
      albumId: '2253475038016345',
    },
  ],
  [
    'https://www.facebook.com/StopFrackingOhio/photos/?tab=album&album_id=331405510212583',
    'album',
    {
      scheme: 'https',
      host: 'www.facebook.com',
      page: 'StopFrackingOhio',
      albumId: '331405510212583',
    },
  ],
  [
    'https://m.facebook.com/media/set/?set=oa.2066194450675973',
    'album',
    { scheme: 'https', host: 'm.facebook.com', setId: 'oa.2066194450675973' },
  ],
  [
    'https://www.facebook.com/ashley.bovan/albums/238744719496409/',
    'album',
    {
      scheme: 'https',
      host: 'www.facebook.com',
      page: 'ashley.bovan',
      albumId: '238744719496409',
    },
  ],
  ['https://fb.watch/GUYDvOdCrO/', 'video', { code: 'GUYDvOdCrO' }],
  ['https://fb.watch/GUYDvOdCrO', 'video', { code: 'GUYDvOdCrO' }],
  [
    'https://www.facebook.com/plugins/video.php?href=https://fb.watch/GUYDvOdCrO/',
    'video',
    { code: 'GUYDvOdCrO' },
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https://fb.watch/1tQHpQ8Hho/&show_text=true',
    'video',
    { code: '1tQHpQ8Hho' },
  ],
  [
    'https://web.facebook.com/dale.ghent/videos/1547460739144960/',
    'video',
    { scheme: 'https', host: 'web.facebook.com', page: 'dale.ghent', videoId: '1547460739144960' },
  ],
  [
    'https://business.facebook.com/dale.ghent/videos/1547460739144960/',
    'video',
    {
      scheme: 'https',
      host: 'business.facebook.com',
      page: 'dale.ghent',
      videoId: '1547460739144960',
    },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.facebook.com/plugins/video.php?height=314&amp;href=https%3A%2F%2Fwww.facebook.com%2Fnolimitblades%2Fvideos%2F835543906514182%2F&amp;t=0',
    'video',
    {
      t: '0',
      host: 'www.facebook.com',
      page: 'nolimitblades',
      videoId: '835543906514182',
      scheme: 'https',
    },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.facebook.com/nasa/videos/',
  'https://www.facebook.com/help/videos/',
  'https://www.facebook.com/watch',
  'https://fb.watch/v/123456/',
  'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=../etc',
  'https://www.facebook.com/plugins/video.php?href=https://evil.test/watch/?v=123456',
  'https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fx',
  'https://evil.test/watch/?v=835543906514182',
  'https://www.facebook.com/nasa/posts/',
  'https://www.facebook.com/nasa/photos/',
  'https://www.facebook.com/photo.php?fbid=banana',
  'https://www.facebook.com/media/set/',
  'https://www.facebook.com/StopFrackingOhio/photos/?tab=album',
  'https://www.facebook.com/media/albums/?id=49552472139',
  'https://www.facebook.com/plugins/post.php?href=https://evil.test/nasa/posts/123',
  'https://www.facebook.com/x/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2FPageName%2Fposts%2F123',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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
    'https://www.facebook.com/video.php?v=682777838768724',
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=682777838768724',
  ],
  [
    'https://www.facebook.com/photo.php?v=710919938960638&set=vb.174516135934357&type=2&theater',
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=710919938960638',
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fphoto.php%3Fv%3D710919938960638',
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=710919938960638',
  ],
  [
    'https://www.facebook.com/100011095422941/videos/682777838768724/UzpfSTEwMDAyODQzOTUyOTQyMDoyNjgxOTk2NDM4MjAzNTM/',
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=682777838768724',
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
  [
    'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fmedia%2Fset%2F%3Fset%3Da.10155707990571721%26type%3D1%26l%3D5bd641935d&width=500&show_text=true&height=645',
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/media/set/?set=a.10155707990571721',
  ],
  [
    'https://web.facebook.com/plugins/post.php?href=https%3A%2F%2Fweb.facebook.com%2Fmedia%2Fset%2F%3Fset%3Da.1374713312555123.1073741904.100000494027052%26type%3D3&width=500',
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/media/set/?set=a.1374713312555123',
  ],
  [
    'https://www.facebook.com/pg/Reebok.Taiwan/photos/?tab=album&album_id=2253475038016345&__tn__=-UC-R',
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/media/set/?set=a.2253475038016345',
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/media/set/?set=oa.2066194450675973&type=3&type=3&width=500',
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/media/set/?set=oa.2066194450675973',
  ],
  [
    'https://www.facebook.com/media/set/?set=a.2806564776100939&type=3',
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/media/set/?set=a.2806564776100939',
  ],
  [
    'https://fb.watch/2tpKgOGUzb/',
    'https://www.facebook.com/plugins/video.php?href=https://fb.watch/2tpKgOGUzb/',
  ],
  [
    'https://www.facebook.com/plugins/video.php?height=360&href=https://fb.watch/vYrN42vKZX/&show_text=0&t=5',
    'https://www.facebook.com/plugins/video.php?href=https://fb.watch/vYrN42vKZX/&t=5',
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https://fb.watch/1tQHpQ8Hho/&show_text=true',
    'https://www.facebook.com/plugins/video.php?href=https://fb.watch/1tQHpQ8Hho/',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/nolimitblades/videos/835543906514182/&t=5',
    'https://www.facebook.com/watch/?v=835543906514182',
  ],
  [
    'https://www.facebook.com/plugins/video.php?href=https://fb.watch/vYrN42vKZX/',
    'https://fb.watch/vYrN42vKZX/',
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2FBlowflyOfficial%2Fposts%2F10153426898243990',
    'https://www.facebook.com/BlowflyOfficial/posts/10153426898243990',
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/photo.php?fbid=317243261734291%26type=3',
    'https://www.facebook.com/photo/?fbid=317243261734291',
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fmedia%2Fset%2F%3Fset%3Da.2806564776100939%26type%3D3&width=500',
    'https://www.facebook.com/media/set/?set=a.2806564776100939',
  ],
  [
    'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/media/set/?set=oa.2066194450675973&type=3&type=3&width=500',
    'https://www.facebook.com/media/set/?set=oa.2066194450675973',
  ],
  [
    'https://www.facebook.com/BlowflyOfficial/posts/10153426898243990/',
    'https://www.facebook.com/BlowflyOfficial/posts/10153426898243990',
  ],
]

const profileCases: Array<[string, Record<string, string>]> = [
  ['https://www.facebook.com/PageName', { page: 'PageName' }],
  ['https://www.facebook.com/spiritalivegr/', { page: 'spiritalivegr' }],
]

describe('facebook', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(facebook, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(facebook.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(facebook, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(facebook.getPageUrl(value)).toBe(expected)
  })

  it.each(profileCases)('should read %s as the author profile', (value, expected) => {
    const profile = facebook.readProfileUrl(value)

    expect(profile?.values).toEqual(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(facebook, [value, key, params], true)
    })
  })
})
