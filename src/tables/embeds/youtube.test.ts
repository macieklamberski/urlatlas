import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { youtube } from './youtube.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://www.youtube.com/embed/dQw4w9WgXcQ&t=6s',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', settings: 't=6s', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/v/___FQjFSEQ8&hl=en',
    'video',
    { host: 'www.youtube.com', videoId: '___FQjFSEQ8', settings: 'hl=en', scheme: 'https' },
  ],
  [
    'https://youtube.googleapis.com/v/dQw4w9WgXcQ&fs=1',
    'video',
    { videoId: 'dQw4w9WgXcQ', settings: 'fs=1' },
  ],
  [
    'https://www.youtube.com/embed?listType=playlist&list=PLD3POU3BaKKMROzqVA0J4gWOjBCqtUWY_',
    'playlist',
    { host: 'www.youtube.com', list: 'PLD3POU3BaKKMROzqVA0J4gWOjBCqtUWY_', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/embed/live_stream?channel=UCX6OQ3DkcsbYNE6H8uQQuVA',
    'live-stream',
    { channelId: 'UCX6OQ3DkcsbYNE6H8uQQuVA' },
  ],
  [
    'https://www.youtube.com/watch_popup?v=dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/watch?vi=dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/watch/_aKg3v9KBKo',
    'video',
    { host: 'www.youtube.com', videoId: '_aKg3v9KBKo', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/embed/watch?v=dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  ['https://www.youtube.com/embed/dQw4w9WgXcQ', 'video', { videoId: 'dQw4w9WgXcQ' }],
  [
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=10&end=20',
    'video',
    { videoId: 'dQw4w9WgXcQ', start: '10', end: '20' },
  ],
  [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
    'video',
    {
      host: 'www.youtube.com',
      videoId: 'dQw4w9WgXcQ',
      list: 'PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
      scheme: 'https',
    },
  ],
  ['https://youtu.be/dQw4w9WgXcQ', 'video', { videoId: 'dQw4w9WgXcQ' }],
  [
    'https://www.youtube.com/shorts/dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/live/dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/v/dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/e/dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/video/dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/w/dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  [
    'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube-nocookie.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  ['https://youtube.googleapis.com/v/dQw4w9WgXcQ', 'video', { videoId: 'dQw4w9WgXcQ' }],
  [
    'https://www.youtube.com/embed/shorts/dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  [
    'http://www.youtube.com/apiplayer?video_id=dQw4w9WgXcQ&version=3',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'http' },
  ],
  [
    'http://www.youtube.com/watch#!v=dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'http' },
  ],
  [
    'http://www.youtube.com/watch#!v=dQw4w9WgXcQ&feature=related',
    'video',
    {
      host: 'www.youtube.com',
      videoId: 'dQw4w9WgXcQ',
      settings: 'feature=related',
      scheme: 'http',
    },
  ],
  [
    'http://www.youtube.com/user/SomeUser#p/u/1/hT_nvWreIhg',
    'video',
    {
      host: 'www.youtube.com',
      user: 'SomeUser',
      grid: 'u/1',
      videoId: 'hT_nvWreIhg',
      scheme: 'http',
    },
  ],
  [
    'http://www.youtube.com/user/SomeUser#p/a/u/0/dQw4w9WgXcQ',
    'video',
    {
      host: 'www.youtube.com',
      user: 'SomeUser',
      grid: 'a/u/0',
      videoId: 'dQw4w9WgXcQ',
      scheme: 'http',
    },
  ],
  [
    'https://m.youtube.com/watch?v=dQw4w9WgXcQ',
    'video',
    { host: 'm.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/embed/videoseries?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
    'playlist',
    { list: 'PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI' },
  ],
  [
    'https://www.youtube.com/embed/playlist?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
    'playlist',
    { host: 'www.youtube.com', list: 'PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/embed?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
    'playlist',
    { host: 'www.youtube.com', list: 'PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/playlist?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
    'playlist',
    { host: 'www.youtube.com', list: 'PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/embed?listType=user_uploads&list=YouTube',
    'uploads',
    { user: 'YouTube' },
  ],
  [
    'https://www.youtube-nocookie.com/embed?listType=user_uploads&list=YouTube',
    'uploads',
    { host: 'www.youtube-nocookie.com', user: 'YouTube', scheme: 'https' },
  ],
  ['http://www.youtube.com/user/SomeUser#p/u', 'uploads', { user: 'SomeUser' }],
  ['https://www.youtube.com/embed/videoseries', 'playlist', {}],
  [
    'https://www.youtube.com/embed/videoseries?list=PLB863A0EC10FE8F5B',
    'playlist',
    { list: 'PLB863A0EC10FE8F5B' },
  ],
  [
    'https://www.youtube.com/p/B863A0EC10FE8F5B',
    'flash-playlist',
    { flashList: 'B863A0EC10FE8F5B' },
  ],
  [
    'http://www.youtube.com/p/7BE4DDAC0A0D31AF?hl=es_ES&fs=1',
    'flash-playlist',
    { flashList: '7BE4DDAC0A0D31AF' },
  ],
  [
    'http://www.youtube.com/p/B863A0EC10FE8F5B&hl=en&fs=1',
    'flash-playlist',
    {
      host: 'www.youtube.com',
      flashList: 'B863A0EC10FE8F5B',
      settings: 'hl=en&fs=1',
      scheme: 'http',
    },
  ],
  ['https://www.youtube.com/embed/live_stream', 'live-stream', {}],
  [
    'https://yewtu.be/embed/OINa46HeWg8',
    'video',
    { host: 'yewtu.be', videoId: 'OINa46HeWg8', scheme: 'https' },
  ],
  [
    'https://invidious.fdn.fr/embed/uC7h7pku900',
    'video',
    { host: 'invidious.fdn.fr', videoId: 'uC7h7pku900', scheme: 'https' },
  ],
  [
    'https://piped.adminforge.de/embed/-oschd3Jshk',
    'video',
    { host: 'piped.adminforge.de', videoId: '-oschd3Jshk', scheme: 'https' },
  ],
  [
    'https://inv.nadeko.net/embed/jTL_7Dhv6ww',
    'video',
    { host: 'inv.nadeko.net', videoId: 'jTL_7Dhv6ww', scheme: 'https' },
  ],
  [
    'https://yewtu.be/embed/4hDbhjgsAHg?t=7',
    'video',
    { host: 'yewtu.be', videoId: '4hDbhjgsAHg', start: '7', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', start: '90', scheme: 'https' },
  ],
  ['https://youtu.be/dQw4w9WgXcQ?si=abc&t=90', 'video', { videoId: 'dQw4w9WgXcQ', start: '90' }],
  [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ#t=220',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', start: '220', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/embed/dQw4w9WgXcQ?time_continue=90',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', start: '90', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/embed/dQw4w9WgXcQ#t=24',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', start: '24', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=1m30s',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', start: '1m30s', scheme: 'https' },
  ],
  [
    'https://youtube.com/watch?v=/dQw4w9WgXcQ',
    'video',
    { host: 'youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
  [
    'https://www.youtube.com/embed/https://youtu.be/E0kcLClTL4w?rel=0',
    'video',
    { videoId: 'E0kcLClTL4w' },
  ],
  [
    'https://www.youtube.com/embed/HLskmvDeOkI\\u0026pp=0gcJCUAEdf6zKzOD?controls=1',
    'video',
    {
      host: 'www.youtube.com',
      videoId: 'HLskmvDeOkI',
      settings: 'pp=0gcJCUAEdf6zKzOD',
      scheme: 'https',
    },
  ],
  [
    'https://music.youtube.com/watch?v=dQw4w9WgXcQ',
    'video',
    { scheme: 'https', host: 'music.youtube.com', videoId: 'dQw4w9WgXcQ' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.youtube.com/embed/dQw4w9WgXcQ?wmode=transparent&amp;amp;start=30',
    'video',
    { videoId: 'dQw4w9WgXcQ', start: '30' },
  ],
  [
    'https://www.youtube.com/watch?v=ohNqsS0sh6w&#038;list=RDohNqsS0sh6w&#038;start_radio=1',
    'video',
    { host: 'www.youtube.com', videoId: 'ohNqsS0sh6w', list: 'RDohNqsS0sh6w', scheme: 'https' },
  ],
  ['https://www.youtube.com/embed//dQw4w9WgXcQ', 'video', { videoId: 'dQw4w9WgXcQ' }],
  [
    'https://www.youtube.com/Watch?v=dQw4w9WgXcQ',
    'video',
    { host: 'www.youtube.com', videoId: 'dQw4w9WgXcQ', scheme: 'https' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.youtube.com/@MrBeast',
  'https://www.youtube.com/embed/abc',
  'https://example.com/embed/dQw4w9WgXcQ',
  'http://www.youtube.com/p/',
  'https://pipedrive.example.com/embed/zz5KauCbjPI',
  'https://notyewtu.be/embed/fHKJ6IXcJ0I',
  'http://openyoutube.co/watch?v=QE_akHs8um0',
  'https://youtube.example.com/embed/dQw4w9WgXcQ',
  'https://tube.rvere.com/embed?v=u6Ay3ZP',
  'https://iv.melmac.space/embed/fHKJ6IXcJ0I',
  'http://go.youtube.com/v/dQw4w9WgXcQ',
  'https://www.youtube.com/embed/https://i.ytimg.com/vi/bRA832UQ4T0',
  'https://www.youtube.com/embed/https://example.com/watch?v=dQw4w9WgXcQ',
  'https://www.youtube.com/embed/https://www.youtube.com/watch?v=?rel=0',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.youtube.com/embed/dQw4w9WgXcQ&t=6s', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  [
    'https://www.youtube.com/embed/dQw4w9WgXcQ#t=24',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=24',
  ],
  [
    'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?end=60#t=24',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=24&end=60',
  ],
  [
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=10#t=24',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=10',
  ],
  [
    'https://www.youtube.com/embed/0813gcZ1Uw8#t=98?wmode=opaque',
    'https://www.youtube.com/embed/0813gcZ1Uw8?start=98',
  ],
  [
    'https://www.youtube.com/embed/0813gcZ1Uw8#t=98&wmode=opaque',
    'https://www.youtube.com/embed/0813gcZ1Uw8?start=98',
  ],
  [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ#t=220?wmode=opaque',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=220',
  ],
  [
    'https://youtu.be/dQw4w9WgXcQ?start=10#t=24&autoplay=1',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=10',
  ],
  ['https://www.youtube.com/v/___FQjFSEQ8&hl=en', 'https://www.youtube.com/embed/___FQjFSEQ8'],
  [
    'https://youtube.googleapis.com/v/dQw4w9WgXcQ&fs=1',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
  ],
  [
    'https://www.youtube.com/embed?listType=playlist&list=PLD3POU3BaKKMROzqVA0J4gWOjBCqtUWY_',
    'https://www.youtube.com/embed/videoseries?list=PLD3POU3BaKKMROzqVA0J4gWOjBCqtUWY_',
  ],
  [
    'https://www.youtube.com/watch_popup?v=dQw4w9WgXcQ',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
  ],
  [
    'https://www.youtube.com/watch?vi=dQw4w9WgXcQ&start=30',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=30',
  ],
  ['https://www.youtube.com/watch/_aKg3v9KBKo', 'https://www.youtube.com/embed/_aKg3v9KBKo'],
  [
    'https://www.youtube.com/embed/watch?v=dQw4w9WgXcQ',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
  ],
  ['https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
  ],
  ['https://youtu.be/dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  ['https://www.youtube.com/shorts/dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  ['https://www.youtube.com/live/dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  ['https://www.youtube.com/v/dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  ['http://br.youtube.com/v/dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  ['http://uk.youtube.com/v/dQw4w9WgXcQ&hl=en', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  ['http://web1.nyc.youtube.com/v/dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  ['http://www.youtube.co/embed/obLA4ZagGew', 'https://www.youtube.com/embed/obLA4ZagGew'],
  ['https://youtube.co/watch?v=QE_akHs8um0', 'https://www.youtube.com/embed/QE_akHs8um0'],
  ['https://youtube.be/embed/dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  ['https://www.youtube.be/embed/dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  ['http://www.youtube.com.br/v/dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  ['https://tube.rvere.com/embed?v=u6Ay3ZPIuXg', 'https://www.youtube.com/embed/u6Ay3ZPIuXg'],
  [
    'https://tube.rvere.com/embed?v=u6Ay3ZPIuXg&list=PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf',
    'https://www.youtube.com/embed/u6Ay3ZPIuXg?list=PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf',
  ],
  ['https://www.youtube.com/e/dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  ['https://www.youtube.com/video/dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  ['https://www.youtube.com/w/dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  [
    'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
  ],
  ['https://youtube.googleapis.com/v/dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  ['https://m.youtube.com/watch?v=dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  [
    'https://www.youtube.com/embed/shorts/dQw4w9WgXcQ?start=5',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=5',
  ],
  [
    'http://www.youtube.com/apiplayer?version=3&video_id=dQw4w9WgXcQ&start=30',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=30',
  ],
  [
    'http://www.youtube.com/watch#!v=dQw4w9WgXcQ&feature=related',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
  ],
  [
    'http://www.youtube.com/user/SomeUser#p/c/7EF709E37D93E1E4/0/e-ORhEE9VVg',
    'https://www.youtube.com/embed/e-ORhEE9VVg',
  ],
  [
    'https://www.youtube.com/embed/playlist?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
    'https://www.youtube.com/embed/videoseries?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
  ],
  [
    'https://www.youtube.com/embed?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
    'https://www.youtube.com/embed/videoseries?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
  ],
  [
    'https://www.youtube.com/playlist?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
    'https://www.youtube.com/embed/videoseries?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI',
  ],
  [
    'https://www.youtube.com/embed/videoseries?autoplay=1',
    'https://www.youtube.com/embed/videoseries',
  ],
  [
    'http://www.youtube.com/p/7BE4DDAC0A0D31AF?hl=es_ES&fs=1',
    'https://www.youtube.com/embed/videoseries?list=PL7BE4DDAC0A0D31AF',
  ],
  [
    'http://www.youtube.com/p/B863A0EC10FE8F5B&hl=en&fs=1',
    'https://www.youtube.com/embed/videoseries?list=PLB863A0EC10FE8F5B',
  ],
  [
    'http://www.youtube.com/p/somechannelname',
    'https://www.youtube.com/embed/videoseries?list=PLsomechannelname',
  ],
  [
    'https://www.youtube.com/embed/live_stream?autoplay=1',
    'https://www.youtube.com/embed/live_stream',
  ],
  [
    'https://www.youtube-nocookie.com/embed?listType=user_uploads&list=YouTube',
    'https://www.youtube.com/embed?listType=user_uploads&list=YouTube',
  ],
  ['https://yewtu.be/embed/OINa46HeWg8', 'https://www.youtube.com/embed/OINa46HeWg8'],
  ['https://inv.riverside.rocks/embed/PwV1-wZzT1Y', 'https://www.youtube.com/embed/PwV1-wZzT1Y'],
  [
    'https://invidious.snopyta.org/embed/CjOT3CFy15Y?start=1009',
    'https://www.youtube.com/embed/CjOT3CFy15Y?start=1009',
  ],
  [
    'https://inv.nadeko.net/embed/videoseries?list=OLAK5uy_nVrjWQJmbCwPk4l9KSh3t-zh46M7hs9tU',
    'https://www.youtube.com/embed/videoseries?list=OLAK5uy_nVrjWQJmbCwPk4l9KSh3t-zh46M7hs9tU',
  ],
  ['https://yewtu.be/embed/4hDbhjgsAHg?t=7', 'https://www.youtube.com/embed/4hDbhjgsAHg?start=7'],
  [
    'https://invidious.silkky.cloud/embed/hZaQfnW1djo?time_continue=2&hl=en-US&local=true&autoplay=0&subtitles=%2C%2C',
    'https://www.youtube.com/embed/hZaQfnW1djo?start=2',
  ],
  [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=90',
  ],
  ['https://youtu.be/dQw4w9WgXcQ#t=90', 'https://www.youtube.com/embed/dQw4w9WgXcQ?start=90'],
  [
    'https://www.youtube.com/embed/dQw4w9WgXcQ?t=90',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=90',
  ],
  [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=1m30s',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=1m30s',
  ],
  [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ&start=10&t=42',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=10',
  ],
  [
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=90s',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=90s',
  ],
  ['https://youtube.com/watch?v=/dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  [
    'https://www.youtube.com/embed/https://youtu.be/E0kcLClTL4w?rel=0',
    'https://www.youtube.com/embed/E0kcLClTL4w',
  ],
  [
    'https://www.youtube.com/embed/https://www.youtube.com/watch?v=eJX29iaqWYA',
    'https://www.youtube.com/embed/eJX29iaqWYA',
  ],
  [
    'http://www.youtube.com/embed/http://www.youtube.com/watch?feature=player_embedded&v=Y_BcPflOAQc',
    'https://www.youtube.com/embed/Y_BcPflOAQc',
  ],
  [
    'https://www.youtube.com/embed/https://www.youtube.com/watch?v=4XAnOL8DKIs?rel=0&wmode=opaque',
    'https://www.youtube.com/embed/4XAnOL8DKIs',
  ],
  [
    'https://www.youtube.com/embed/https://www.youtube.com/watch?v=PH6l-oH_kWM&t=1366s?origin=https://example.com&wmode=opaque',
    'https://www.youtube.com/embed/PH6l-oH_kWM?start=1366s',
  ],
  [
    'http://www.youtube.com/embed/https://www.youtube.com/v/XUH7sjHeuOw',
    'https://www.youtube.com/embed/XUH7sjHeuOw',
  ],
  [
    'https://www.youtube.com/embed/https://www.youtube.com/embed/Ji1XFQa2Bhs?version=3&rel=1',
    'https://www.youtube.com/embed/Ji1XFQa2Bhs',
  ],
  [
    'https://www.youtube.com/embed/https://youtube.com/shorts/dQw4w9WgXcQ?feature=share',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
  ],
  [
    'https://www.youtube.com/embed/https://youtube.com/playlist?list=PLP2wHOv06b-6V8gbzxHIDH5CXifmgz6iR',
    'https://www.youtube.com/embed/videoseries?list=PLP2wHOv06b-6V8gbzxHIDH5CXifmgz6iR',
  ],
  [
    'https://www.youtube.com/embed/HLskmvDeOkI\\u0026pp=0gcJCUAEdf6zKzOD?controls=1',
    'https://www.youtube.com/embed/HLskmvDeOkI',
  ],
  [
    'https://www.youtube.com/embed/Ig0LtfqpDy0\\u0026t=78s?controls=1',
    'https://www.youtube.com/embed/Ig0LtfqpDy0?start=78s',
  ],
  [
    'https://www.youtube.com/embed/jEkQsOsmC88\\u0026t=21s\\u0026pp=0gcJCV4AdtSAhXgk?controls=1',
    'https://www.youtube.com/embed/jEkQsOsmC88?start=21s',
  ],
  [
    'https://www.youtube.com/embed/8ix4uFwK8n4\\u0026list=PLwfi3XxgsnLM7qDf8nDGkXi40qU_cwHkh?controls=1',
    'https://www.youtube.com/embed/8ix4uFwK8n4?list=PLwfi3XxgsnLM7qDf8nDGkXi40qU_cwHkh',
  ],
  [
    'https://www.youtube.com/embed/ohNqsS0sh6w\\u0026list=RDohNqsS0sh6w\\u0026start_radio=1',
    'https://www.youtube.com/embed/ohNqsS0sh6w?list=RDohNqsS0sh6w',
  ],
  [
    'https://www.youtube.com/embed/PkuH0gqxKaYu0026t=248s?version=3',
    'https://www.youtube.com/embed/PkuH0gqxKaY?start=248s',
  ],
  [
    'https://www.youtube.com/embed/w4lJnLR1ziEu0026pp=YAHIAQHwAQG6AwIYAugFAaIG?hl=es',
    'https://www.youtube.com/embed/w4lJnLR1ziE',
  ],
  [
    'https://www.youtube.com/embed/GZ-k3oblIM8u0026amp;t=18s?version=3',
    'https://www.youtube.com/embed/GZ-k3oblIM8?start=18s',
  ],
  [
    'https://www.youtube.com/embed/jP42O454cAAu0026amp;list=PL8666uaTYcRBqbCa7Yg1zoTMIekusruwj?version=3',
    'https://www.youtube.com/embed/jP42O454cAA?list=PL8666uaTYcRBqbCa7Yg1zoTMIekusruwj',
  ],
  [
    'https://www.youtube.com/embed/xT1jM2OmI5ou0026list=PLIP325tCV9PhyJdPnUw_H7xnOPuFlnrrF?hl=es',
    'https://www.youtube.com/embed/xT1jM2OmI5o?list=PLIP325tCV9PhyJdPnUw_H7xnOPuFlnrrF',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=30',
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  ],
  ['https://youtu.be/dQw4w9WgXcQ', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'],
  [
    'https://www.youtube.com/embed/videoseries?list=PLB863A0EC10FE8F5B',
    'https://www.youtube.com/playlist?list=PLB863A0EC10FE8F5B',
  ],
  [
    'https://www.youtube.com/embed/https://youtu.be/E0kcLClTL4w?rel=0',
    'https://www.youtube.com/watch?v=E0kcLClTL4w',
  ],
  [
    'https://www.youtube.com/p/B863A0EC10FE8F5B',
    'https://www.youtube.com/playlist?list=PLB863A0EC10FE8F5B',
  ],
  [
    'https://www.youtube.com/embed?listType=user_uploads&list=YouTube',
    'https://www.youtube.com/user/YouTube',
  ],
  [
    'https://www.youtube.com/embed/live_stream?channel=UCX6OQ3DkcsbYNE6H8uQQuVA',
    'https://www.youtube.com/channel/UCX6OQ3DkcsbYNE6H8uQQuVA',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.youtube.com/embed/dQw4w9WgXcQ?wmode=transparent&amp;amp;start=30',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=30',
  ],
  [
    'https://www.youtube.com/watch?v=ohNqsS0sh6w&#038;list=RDohNqsS0sh6w&#038;start_radio=1',
    'https://www.youtube.com/embed/ohNqsS0sh6w?list=RDohNqsS0sh6w',
  ],
  ['https://www.youtube.com/embed//dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  ['https://www.youtube.com/Watch?v=dQw4w9WgXcQ', 'https://www.youtube.com/embed/dQw4w9WgXcQ'],
  [
    'https://www.yewtu.be/embed/3YzRyjDLov8?autoplay=0&rel=0',
    'https://www.youtube.com/embed/3YzRyjDLov8',
  ],
  ['https://www.invidio.us/embed/i1IKnWDecwA', 'https://www.youtube.com/embed/i1IKnWDecwA'],
]

const builtMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://www.youtube.com/p/B863A0EC10FE8F5B&hl=en&fs=1',
    'https://www.youtube.com/embed/videoseries?list=PLB863A0EC10FE8F5B',
  ],
]

describe('youtube', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(youtube, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(youtube.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(youtube, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(youtube.getPageUrl(value)).toBe(expected)
  })

  it.each(builtMainUrlCases)('should build %s back from its values', (value, expected) => {
    const read = youtube.readUrl(value)

    expect(read && youtube.buildUrl(read.key, read.values)).toBe(expected)
  })

  it('should read a video behind a long run of glued queries', () => {
    const value = `https://www.youtube.com/embed/https://youtu.be/E0kcLClTL4w${'?a=b'.repeat(50_000)}`
    const expected = 'https://www.youtube.com/embed/E0kcLClTL4w'

    expect(youtube.getMainUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(youtube, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(youtube, [value, expected], true)
    })
  })
})
