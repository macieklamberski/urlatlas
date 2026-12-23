import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { vimeo } from './vimeo.js'

const embedCases: Array<EmbedCase> = [
  ['https://player.vimeo.com/video/76979871', 'video', { id: '76979871' }],
  [
    'https://player.vimeo.com/video/76979871?h=a52724358e',
    'video',
    { id: '76979871', h: 'a52724358e' },
  ],
  ['https://player.vimeo.com/video/76979871?loop=1', 'video', { id: '76979871', loop: '1' }],
  ['https://player.vimeo.com/video/39880751#t=64', 'video', { id: '39880751', t: '64' }],
  [
    'https://player.vimeo.com/video/39880751?t=10s#t=64',
    'video',
    { id: '39880751', queryT: '10s', t: '64' },
  ],
  [
    'https://player.vimeo.com/video/1183093083#t=4m16s&title=0&byline=0',
    'video',
    { id: '1183093083', t: '4m16s' },
  ],
  [
    'https://player.vimeo.com/video/76979871#t=10s&end=15s',
    'video',
    { id: '76979871', t: '10s', end: '15s' },
  ],
  [
    'https://player.vimeo.com/video/76979871#t=10s&end=15s&title=0',
    'video',
    { id: '76979871', t: '10s', end: '15s' },
  ],
  ['https://player.vimeo.com/video/76979871#end=15s', 'video', { id: '76979871', end: '15s' }],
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
  ['https://vimeo.com/manage/videos/76979871', 'video', { id: '76979871' }],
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

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://player.vimeo.com/video/1183093083#t=4m16s?title=0&byline=0',
    'video',
    { id: '1183093083', t: '4m16s' },
  ],
  ['https://www.vimeo.com/76979871', 'video', { id: '76979871' }],
  ['https://vimeo.com/76979871/', 'video', { id: '76979871' }],
  ['https://player.vimeo.com/video/76979871/', 'video', { id: '76979871' }],
  ['https://vimeo.com/showcase/5371408/', 'showcase', { showcaseId: '5371408' }],
  ['https://vimeo.com/event/4250496/embed/', 'event', { eventId: '4250496' }],
  ['https://player.vimeo.com/VIDEO/76979871', 'video', { id: '76979871' }],
  [
    'http://www.vimeo.com/moogaloop.swf?clip_id=8944133&server=www.vimeo.com',
    'video',
    { id: '8944133' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://vimeo.com/channels/927',
  'https://vimeo.com/groups/195',
  'https://vimeo.com/ondemand/20704',
  'https://vimeo.com/users/152184',
  'https://vimeo.com/search/76979871',
  'https://vimeo.com/watch/76979871',
  'https://vimeo.com/user/profile',
  'https://vimeo.com/event/22567/chat',
  'https://vimeo.com/event/6084402/embed/schedule',
  'https://vimeo.com/showcase/highlights',
  'https://vimeo.com/76979871/a52724358e%3f',
  'https://player.vimeo.com/video/76979871?h=zzzz',
  'https://vimeo.com/user170863801/review/76979871',
  'https://evil.test/76979871',
  'http://vimeo.com/moogaloop.swf?server=vimeo.com',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://staging.vimeo.com/moogaloop.swf?clip_id=6419431&server=staging.vimeo.com',
    'https://player.vimeo.com/video/6419431',
  ],
  [
    'https://vimeo.com/76979871/a52724358e?t=30s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30s',
  ],
  [
    'https://player.vimeo.com/video/76979871?t=30s',
    'https://player.vimeo.com/video/76979871#t=30s',
  ],
  ['https://vimeo.com/76979871?t=1m30s', 'https://player.vimeo.com/video/76979871#t=1m30s'],
  [
    'https://player.vimeo.com/video/39880751?t=10s#t=64',
    'https://player.vimeo.com/video/39880751#t=64',
  ],
  ['https://vimeo.com/39880751?t=10s#t=64', 'https://player.vimeo.com/video/39880751#t=64'],
  [
    'https://vimeo.com/76979871/a52724358e?t=10#t=64',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=64',
  ],
  [
    'https://player.vimeo.com/video/76979871?h=a52724358e&t=10#t=64',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=64',
  ],
  [
    'https://player.vimeo.com/video/1183093083#t=4m16s&title=0&byline=0',
    'https://player.vimeo.com/video/1183093083#t=4m16s',
  ],
  [
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m&title=0',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m',
  ],
  ['https://player.vimeo.com/video/76979871#t=', 'https://player.vimeo.com/video/76979871'],
  [
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  ['https://player.vimeo.com/video/76979871#t=90', 'https://player.vimeo.com/video/76979871#t=90'],
  ['https://vimeo.com/76979871#t=30s', 'https://player.vimeo.com/video/76979871#t=30s'],
  [
    'https://vimeo.com/76979871/a52724358e#t=30s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30s',
  ],
  ['https://player.vimeo.com/video/76979871#title=0', 'https://player.vimeo.com/video/76979871'],
  [
    'https://vimeo.com/286432501?fl=pl&fe=sh#t=4m48s&end=5m43s',
    'https://player.vimeo.com/video/286432501#t=4m48s&end=5m43s',
  ],
  [
    'https://player.vimeo.com/video/76979871#t=10s&end=15s',
    'https://player.vimeo.com/video/76979871#t=10s&end=15s',
  ],
  [
    'https://player.vimeo.com/video/76979871#t=10s&end=15s&title=0',
    'https://player.vimeo.com/video/76979871#t=10s&end=15s',
  ],
  [
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=10s&end=15s&title=0',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=10s&end=15s',
  ],
  [
    'https://player.vimeo.com/video/76979871?t=5s#t=10s&end=15s',
    'https://player.vimeo.com/video/76979871#t=10s&end=15s',
  ],
  [
    'https://vimeo.com/76979871/a52724358e#t=10s&end=15s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=10s&end=15s',
  ],
  [
    'https://vimeo.com/user170863801/review/76979871/a52724358e#t=10s&end=15s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=10s&end=15s',
  ],
  [
    'https://player2.vimeo.com/video/242463839#t=10s&end=15s',
    'https://player.vimeo.com/video/242463839#t=10s&end=15s',
  ],
  [
    'https://vimeo.com/channels/staffpicks/121649600#t=10s&end=15s',
    'https://player.vimeo.com/video/121649600#t=10s&end=15s',
  ],
  [
    'https://vimeo.com/groups/motion/videos/1249905592#t=10s&end=15s',
    'https://player.vimeo.com/video/1249905592#t=10s&end=15s',
  ],
  [
    'https://vimeo.com/showcase/6531379/video/369120970#t=10s&end=15s',
    'https://player.vimeo.com/video/369120970#t=10s&end=15s',
  ],
  [
    'https://vimeo.com/album/5371408/video/489814615#t=10s&end=15s',
    'https://player.vimeo.com/video/489814615#t=10s&end=15s',
  ],
  [
    'https://player.vimeo.com/video/76979871#end=15s',
    'https://player.vimeo.com/video/76979871#end=15s',
  ],
  [
    'https://player.vimeo.com/video/76979871#end=15s&title=0',
    'https://player.vimeo.com/video/76979871#end=15s',
  ],
  ['https://vimeo.com/76979871#end=15s', 'https://player.vimeo.com/video/76979871#end=15s'],
  [
    'https://vimeo.com/76979871/a52724358e#end=15s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#end=15s',
  ],
  [
    'https://vimeo.com/intelpr/review/250228872/716bb14dd0#t=1h11m25s',
    'https://player.vimeo.com/video/250228872?h=716bb14dd0#t=1h11m25s',
  ],
  [
    'https://vimeo.com/showcase/6531379/video/369120970#t=1852s',
    'https://player.vimeo.com/video/369120970#t=1852s',
  ],
  [
    'https://vimeo.com/channels/staffpicks/121649600#t=13s',
    'https://player.vimeo.com/video/121649600#t=13s',
  ],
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
  ['https://vimeo.com/showcase/5371408/embed2', 'https://vimeo.com/showcase/5371408/embed'],
  [
    'https://player.vimeo.com/hubnut/album/1887237?color=00adef',
    'https://vimeo.com/showcase/1887237/embed',
  ],
  ['https://vimeo.com/m/76979871', 'https://player.vimeo.com/video/76979871'],
  ['https://vimeo.com/manage/videos/76979871', 'https://player.vimeo.com/video/76979871'],
  ['https://vimeo.com/m/76979871#t=30', 'https://player.vimeo.com/video/76979871#t=30'],
  ['https://vimeo.com/m/76979871?t=30', 'https://player.vimeo.com/video/76979871#t=30'],
  ['https://vimeo.com/m/76979871?t=30#t=1m2s', 'https://player.vimeo.com/video/76979871#t=1m2s'],
  [
    'https://vimeo.com/76979871#end=2m3s&t=1m2s',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/76979871#end=2m3s&t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/76979871/a52724358e#end=2m3s&t=1m2s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/76979871/a52724358e#end=2m3s&t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/m/76979871#end=2m3s&t=1m2s',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/m/76979871#end=2m3s&t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/manage/videos/76979871#end=2m3s&t=1m2s',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/manage/videos/76979871#end=2m3s&t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://player.vimeo.com/video/76979871#end=2m3s&t=1m2s',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://player.vimeo.com/video/76979871#end=2m3s&t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://player.vimeo.com/video/76979871?t=30#end=2m3s',
    'https://player.vimeo.com/video/76979871#t=30&end=2m3s',
  ],
  [
    'https://player.vimeo.com/video/76979871?t=30#t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s',
  ],
  [
    'https://player.vimeo.com/video/76979871?h=a52724358e#end=2m3s&t=1m2s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s&end=2m3s',
  ],
  [
    'https://player.vimeo.com/video/76979871?h=a52724358e#end=2m3s&t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s&end=2m3s',
  ],
  [
    'https://player.vimeo.com/video/76979871?h=a52724358e&t=30#end=2m3s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30&end=2m3s',
  ],
  [
    'https://player.vimeo.com/video/76979871?h=a52724358e&t=30#t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s',
  ],
  [
    'https://vimeo.com/76979871?t=30#end=2m3s&t=1m2s',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/76979871?t=30#end=2m3s',
    'https://player.vimeo.com/video/76979871#t=30&end=2m3s',
  ],
  [
    'https://vimeo.com/76979871?t=30#t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s',
  ],
  [
    'https://vimeo.com/76979871?h=a52724358e#t=30',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30',
  ],
  [
    'https://vimeo.com/76979871?h=a52724358e#end=2m3s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#end=2m3s',
  ],
  [
    'https://vimeo.com/76979871/a52724358e?t=30#end=2m3s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30&end=2m3s',
  ],
  [
    'https://vimeo.com/76979871/a52724358e?t=30#t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s',
  ],
  [
    'https://vimeo.com/m/76979871?t=30#end=2m3s',
    'https://player.vimeo.com/video/76979871#t=30&end=2m3s',
  ],
  [
    'https://vimeo.com/m/76979871?t=30#t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s',
  ],
  [
    'https://vimeo.com/manage/videos/76979871?t=30#end=2m3s',
    'https://player.vimeo.com/video/76979871#t=30&end=2m3s',
  ],
  [
    'https://vimeo.com/manage/videos/76979871?t=30#t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s',
  ],
  [
    'https://vimeo.com/m/76979871?h=a52724358e&t=30',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30',
  ],
  [
    'https://vimeo.com/m/76979871?h=a52724358e#t=30',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30',
  ],
  [
    'https://vimeo.com/m/76979871?h=a52724358e#end=2m3s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#end=2m3s',
  ],
  [
    'https://vimeo.com/m/76979871?h=a52724358e#t=1m2s&end=2m3s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/manage/videos/76979871#end=2m3s',
    'https://player.vimeo.com/video/76979871#end=2m3s',
  ],
  [
    'https://vimeo.com/manage/videos/76979871#t=1m2s&end=2m3s',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/manage/videos/76979871#t=30&title=0',
    'https://player.vimeo.com/video/76979871#t=30',
  ],
  ['https://vimeo.com/manage/videos/76979871?t=30', 'https://player.vimeo.com/video/76979871#t=30'],
  [
    'https://vimeo.com/manage/videos/76979871?h=a52724358e',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/m/76979871?h=a52724358e',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  ['https://vimeo.com/manage/videos/76979871#t=30', 'https://player.vimeo.com/video/76979871#t=30'],
  ['https://vimeo.com/m/76979871#t=30&title=0', 'https://player.vimeo.com/video/76979871#t=30'],
  [
    'https://vimeo.com/m/76979871#t=1m2s&end=2m3s',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/m/76979871#t=1m2s&end=2m3s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  ['https://vimeo.com/m/76979871#end=2m3s', 'https://player.vimeo.com/video/76979871#end=2m3s'],
  [
    'https://vimeo.com/m/76979871#end=2m3s&title=0',
    'https://player.vimeo.com/video/76979871#end=2m3s',
  ],
  [
    'https://player.vimeo.com/video/76979871?t=30&h=a52724358e#t=1m2s&end=2m3s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/76979871/a52724358e?t=30#t=1m2s&end=2m3s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/76979871/a52724358e#t=1m2s&end=2m3s&title=0',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s&end=2m3s',
  ],
  [
    'https://player2.vimeo.com/video/76979871?h=a52724358e#t=1m2s&end=2m3s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s&end=2m3s',
  ],
  [
    'https://player.vimeo.com/video/76979871?t=30#t=1m2s&end=2m3s',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/76979871?t=30#t=1m2s&end=2m3s',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/76979871#t=1m2s&end=2m3s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://player.vimeo.com/video/76979871?h=a52724358e#end=2m3s&title=0',
    'https://player.vimeo.com/video/76979871?h=a52724358e#end=2m3s',
  ],
  [
    'https://vimeo.com/76979871/a52724358e#end=2m3s&title=0',
    'https://player.vimeo.com/video/76979871?h=a52724358e#end=2m3s',
  ],
  [
    'https://player2.vimeo.com/video/76979871?h=a52724358e#end=2m3s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#end=2m3s',
  ],
  [
    'https://vimeo.com/user170863801/review/76979871/a52724358e#end=2m3s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#end=2m3s',
  ],
  [
    'https://vimeo.com/76979871#end=2m3s&title=0',
    'https://player.vimeo.com/video/76979871#end=2m3s',
  ],
  [
    'https://player2.vimeo.com/video/76979871#end=2m3s',
    'https://player.vimeo.com/video/76979871#end=2m3s',
  ],
  [
    'https://vimeo.com/channels/documentaryfilm/623446741#end=2m3s',
    'https://player.vimeo.com/video/623446741#end=2m3s',
  ],
  [
    'https://vimeo.com/groups/motion/videos/1249905592#end=2m3s',
    'https://player.vimeo.com/video/1249905592#end=2m3s',
  ],
  [
    'https://vimeo.com/showcase/5371408/video/489814615#end=2m3s',
    'https://player.vimeo.com/video/489814615#end=2m3s',
  ],
  [
    'https://vimeo.com/album/5371408/video/489814615#end=2m3s',
    'https://player.vimeo.com/video/489814615#end=2m3s',
  ],
  [
    'https://vimeo.com/76979871/a52724358e#t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s',
  ],
  [
    'https://player2.vimeo.com/video/76979871?h=a52724358e#t=1m2s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s',
  ],
  [
    'https://player.vimeo.com/video/76979871?t=30&h=a52724358e',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30',
  ],
  [
    'https://vimeo.com/76979871?t=30&h=a52724358e',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30',
  ],
  ['https://vimeo.com/76979871#t=1m2s&title=0', 'https://player.vimeo.com/video/76979871#t=1m2s'],
  [
    'https://player2.vimeo.com/video/76979871#t=1m2s',
    'https://player.vimeo.com/video/76979871#t=1m2s',
  ],
  [
    'https://vimeo.com/groups/motion/videos/1249905592#t=1m2s',
    'https://player.vimeo.com/video/1249905592#t=1m2s',
  ],
  [
    'https://vimeo.com/album/5371408/video/489814615#t=1m2s',
    'https://player.vimeo.com/video/489814615#t=1m2s',
  ],
  [
    'https://player2.vimeo.com/video/76979871?h=a52724358e',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  ['https://vimeo.com/76979871/a52724358e', 'https://player.vimeo.com/video/76979871?h=a52724358e'],
  [
    'https://vimeo.com/76979871?h=a52724358e',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  ['https://vimeo.com/76979871', 'https://player.vimeo.com/video/76979871'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.vimeo.com/76979871', 'https://player.vimeo.com/video/76979871'],
  ['https://vimeo.com/76979871/', 'https://player.vimeo.com/video/76979871'],
  ['https://player.vimeo.com/VIDEO/76979871', 'https://player.vimeo.com/video/76979871'],
  ['https://vimeo.com/76979871#?t=1m2s', 'https://player.vimeo.com/video/76979871#t=1m2s'],
  [
    'http://www.vimeo.com/moogaloop.swf?clip_id=8944133&server=www.vimeo.com',
    'https://player.vimeo.com/video/8944133',
  ],
]

// Each spelling a video row reads, with a start, an end or a hash written in every position.
const spellingMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://player.vimeo.com/video/76979871#title=0&t=1m2s',
    'https://player.vimeo.com/video/76979871#t=1m2s',
  ],
  [
    'https://vimeo.com/76979871#end=2m3s&title=0&t=1m2s',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  ['https://vimeo.com/76979871#&t=1m2s', 'https://player.vimeo.com/video/76979871#t=1m2s'],
  [
    'https://vimeo.com/76979871?t=30#title=0&t=1m2s',
    'https://player.vimeo.com/video/76979871#t=1m2s',
  ],
  ['https://player2.vimeo.com/video/76979871?t=30', 'https://player.vimeo.com/video/76979871#t=30'],
  [
    'https://player2.vimeo.com/video/76979871#t=1m2s&end=2m3s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://player2.vimeo.com/video/76979871?t=30#end=2m3s',
    'https://player.vimeo.com/video/76979871#t=30&end=2m3s',
  ],
  [
    'https://player2.vimeo.com/video/76979871?t=30#t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s',
  ],
  [
    'https://player2.vimeo.com/video/76979871#end=2m3s&t=1m2s',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://player2.vimeo.com/video/76979871#end=2m3s&t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/user170863801/review/76979871/a52724358e?t=30',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30',
  ],
  [
    'https://vimeo.com/user170863801/review/76979871/a52724358e#t=1m2s&end=2m3s&title=0',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/user170863801/review/76979871/a52724358e?t=30#end=2m3s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30&end=2m3s',
  ],
  [
    'https://vimeo.com/user170863801/review/76979871/a52724358e?t=30#t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s',
  ],
  [
    'https://vimeo.com/user170863801/review/76979871/a52724358e#end=2m3s&t=1m2s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/user170863801/review/76979871/a52724358e#end=2m3s&t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/channels/staff/76979871?t=30',
    'https://player.vimeo.com/video/76979871#t=30',
  ],
  [
    'https://vimeo.com/channels/staff/76979871?h=a52724358e',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/channels/staff/76979871?h=a52724358e#t=1m2s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s',
  ],
  [
    'https://vimeo.com/channels/staff/76979871#t=1m2s&end=2m3s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/channels/staff/76979871?t=30#end=2m3s',
    'https://player.vimeo.com/video/76979871#t=30&end=2m3s',
  ],
  [
    'https://vimeo.com/channels/staff/76979871?t=30#t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s',
  ],
  [
    'https://vimeo.com/channels/staff/76979871#end=2m3s&t=1m2s',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/channels/staff/76979871#end=2m3s&t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/groups/motion/videos/76979871?t=30',
    'https://player.vimeo.com/video/76979871#t=30',
  ],
  [
    'https://vimeo.com/groups/motion/videos/76979871?h=a52724358e',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/groups/motion/videos/76979871?h=a52724358e#t=1m2s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s',
  ],
  [
    'https://vimeo.com/groups/motion/videos/76979871#t=1m2s&end=2m3s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/groups/motion/videos/76979871?t=30#end=2m3s',
    'https://player.vimeo.com/video/76979871#t=30&end=2m3s',
  ],
  [
    'https://vimeo.com/groups/motion/videos/76979871?t=30#t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s',
  ],
  [
    'https://vimeo.com/groups/motion/videos/76979871#end=2m3s&t=1m2s',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/groups/motion/videos/76979871#end=2m3s&t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/showcase/5371408/video/76979871?t=30',
    'https://player.vimeo.com/video/76979871#t=30',
  ],
  [
    'https://vimeo.com/showcase/5371408/video/76979871?h=a52724358e',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/showcase/5371408/video/76979871?h=a52724358e#t=1m2s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s',
  ],
  [
    'https://vimeo.com/showcase/5371408/video/76979871#t=1m2s&end=2m3s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/showcase/5371408/video/76979871?t=30#end=2m3s',
    'https://player.vimeo.com/video/76979871#t=30&end=2m3s',
  ],
  [
    'https://vimeo.com/showcase/5371408/video/76979871?t=30#t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s',
  ],
  [
    'https://vimeo.com/showcase/5371408/video/76979871#end=2m3s&t=1m2s',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/showcase/5371408/video/76979871#end=2m3s&t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/album/5371408/video/76979871?t=30',
    'https://player.vimeo.com/video/76979871#t=30',
  ],
  [
    'https://vimeo.com/album/5371408/video/76979871?h=a52724358e',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/album/5371408/video/76979871?h=a52724358e#t=1m2s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s',
  ],
  [
    'https://vimeo.com/album/5371408/video/76979871#t=1m2s&end=2m3s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/album/5371408/video/76979871?t=30#end=2m3s',
    'https://player.vimeo.com/video/76979871#t=30&end=2m3s',
  ],
  [
    'https://vimeo.com/album/5371408/video/76979871?t=30#t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s',
  ],
  [
    'https://vimeo.com/album/5371408/video/76979871#end=2m3s&t=1m2s',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/album/5371408/video/76979871#end=2m3s&t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/moogaloop.swf?clip_id=76979871&t=30',
    'https://player.vimeo.com/video/76979871#t=30',
  ],
  [
    'https://vimeo.com/moogaloop.swf?clip_id=76979871&h=a52724358e',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/moogaloop.swf?clip_id=76979871&h=a52724358e#t=1m2s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s',
  ],
  [
    'https://vimeo.com/moogaloop.swf?clip_id=76979871#t=1m2s&end=2m3s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/moogaloop.swf?clip_id=76979871&t=30#end=2m3s',
    'https://player.vimeo.com/video/76979871#t=30&end=2m3s',
  ],
  [
    'https://vimeo.com/moogaloop.swf?clip_id=76979871&t=30#t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s',
  ],
  [
    'https://vimeo.com/moogaloop.swf?clip_id=76979871#end=2m3s&t=1m2s',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/moogaloop.swf?clip_id=76979871#end=2m3s&t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://staging.vimeo.com/moogaloop.swf?clip_id=76979871&t=30',
    'https://player.vimeo.com/video/76979871#t=30',
  ],
  [
    'https://staging.vimeo.com/moogaloop.swf?clip_id=76979871&h=a52724358e',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://staging.vimeo.com/moogaloop.swf?clip_id=76979871&h=a52724358e#t=1m2s',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s',
  ],
  [
    'https://staging.vimeo.com/moogaloop.swf?clip_id=76979871#t=1m2s&end=2m3s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://staging.vimeo.com/moogaloop.swf?clip_id=76979871&t=30#end=2m3s',
    'https://player.vimeo.com/video/76979871#t=30&end=2m3s',
  ],
  [
    'https://staging.vimeo.com/moogaloop.swf?clip_id=76979871&t=30#t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s',
  ],
  [
    'https://staging.vimeo.com/moogaloop.swf?clip_id=76979871#end=2m3s&t=1m2s',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://staging.vimeo.com/moogaloop.swf?clip_id=76979871#end=2m3s&t=1m2s&title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://player.vimeo.com/video/76979871?t=45#t=30&end=',
    'https://player.vimeo.com/video/76979871',
  ],
  ['https://player.vimeo.com/video/76979871?t=45#end=', 'https://player.vimeo.com/video/76979871'],
  [
    'https://vimeo.com/76979871?h=a52724358e&t=45#t=30&end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/76979871/a52724358e?t=45#end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
]

// Each spelling with a start or an end in both parts, out of order or empty.
const timeMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://vimeo.com/76979871?t=45&h=a52724358e#t=30&end=60',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30&end=60',
  ],
  [
    'https://vimeo.com/76979871?t=45&loop=1#t=30&end=',
    'https://player.vimeo.com/video/76979871?loop=1',
  ],
  ['https://vimeo.com/76979871?t=30&loop=1#end=', 'https://player.vimeo.com/video/76979871?loop=1'],
  [
    'https://vimeo.com/76979871/a52724358e?t=45&loop=1#t=30&end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e&loop=1',
  ],
  [
    'https://vimeo.com/76979871/a52724358e?t=30&loop=1#end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e&loop=1',
  ],
  ['https://vimeo.com/76979871?loop=1#t=', 'https://player.vimeo.com/video/76979871?loop=1'],
  [
    'https://vimeo.com/76979871/a52724358e?loop=1#t=',
    'https://player.vimeo.com/video/76979871?h=a52724358e&loop=1',
  ],
  [
    'https://player2.vimeo.com/video/76979871?t=45&h=a52724358e#t=30&end=60',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30&end=60',
  ],
  [
    'https://player2.vimeo.com/video/76979871?t=30&h=a52724358e#end=60',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30&end=60',
  ],
  [
    'https://vimeo.com/m/76979871?t=45&h=a52724358e#t=30&end=60',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30&end=60',
  ],
  [
    'https://vimeo.com/manage/videos/76979871?h=a52724358e#end=60&t=30',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30&end=60',
  ],
  [
    'https://vimeo.com/manage/videos/76979871?t=45&h=a52724358e#t=30&end=60',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30&end=60',
  ],
  [
    'https://vimeo.com/manage/videos/76979871?t=30&h=a52724358e#end=60',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30&end=60',
  ],
  [
    'https://vimeo.com/channels/staffpicks/76979871?t=45&h=a52724358e#t=30&end=60',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30&end=60',
  ],
  [
    'https://vimeo.com/channels/staffpicks/76979871?t=30&h=a52724358e#end=60',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30&end=60',
  ],
  [
    'https://vimeo.com/groups/shortfilms/videos/76979871?t=45&h=a52724358e#t=30&end=60',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30&end=60',
  ],
  [
    'https://vimeo.com/groups/shortfilms/videos/76979871?t=30&h=a52724358e#end=60',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30&end=60',
  ],
  [
    'https://vimeo.com/showcase/3253534/video/76979871?t=45&h=a52724358e#t=30&end=60',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30&end=60',
  ],
  [
    'https://vimeo.com/showcase/3253534/video/76979871?t=30&h=a52724358e#end=60',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30&end=60',
  ],
  [
    'https://vimeo.com/album/3253534/video/76979871?t=45&h=a52724358e#t=30&end=60',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30&end=60',
  ],
  [
    'https://vimeo.com/album/3253534/video/76979871?t=30&h=a52724358e#end=60',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30&end=60',
  ],
  [
    'https://vimeo.com/moogaloop.swf?clip_id=76979871&t=45&h=a52724358e#t=30&end=60',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30&end=60',
  ],
  [
    'https://vimeo.com/moogaloop.swf?clip_id=76979871&t=30&h=a52724358e#end=60',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30&end=60',
  ],
  [
    'https://staging.vimeo.com/moogaloop.swf?clip_id=76979871&t=45&h=a52724358e#t=30&end=60',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30&end=60',
  ],
  [
    'https://staging.vimeo.com/moogaloop.swf?clip_id=76979871&t=30&h=a52724358e#end=60',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=30&end=60',
  ],
  [
    'https://player2.vimeo.com/video/76979871?h=a52724358e#t=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/76979871?h=a52724358e#t=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/m/76979871?h=a52724358e#t=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/manage/videos/76979871?h=a52724358e#t=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/channels/staffpicks/76979871?h=a52724358e#t=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/groups/shortfilms/videos/76979871?h=a52724358e#t=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/showcase/3253534/video/76979871?h=a52724358e#t=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/album/3253534/video/76979871?h=a52724358e#t=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/user6321441/review/76979871/a52724358e#t=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/moogaloop.swf?clip_id=76979871&h=a52724358e#t=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://staging.vimeo.com/moogaloop.swf?clip_id=76979871&h=a52724358e#t=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://player.vimeo.com/video/76979871?t=45&h=a52724358e#t=30&end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://player.vimeo.com/video/76979871?t=30&h=a52724358e#end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://player2.vimeo.com/video/76979871?t=45&h=a52724358e#t=30&end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://player2.vimeo.com/video/76979871?t=30&h=a52724358e#end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/76979871?t=30&h=a52724358e#end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/m/76979871?t=45&h=a52724358e#t=30&end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/m/76979871?t=30&h=a52724358e#end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/manage/videos/76979871?t=45&h=a52724358e#t=30&end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/manage/videos/76979871?t=30&h=a52724358e#end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/channels/staffpicks/76979871?t=45&h=a52724358e#t=30&end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/channels/staffpicks/76979871?t=30&h=a52724358e#end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/groups/shortfilms/videos/76979871?t=45&h=a52724358e#t=30&end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/groups/shortfilms/videos/76979871?t=30&h=a52724358e#end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/showcase/3253534/video/76979871?t=45&h=a52724358e#t=30&end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/showcase/3253534/video/76979871?t=30&h=a52724358e#end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/album/3253534/video/76979871?t=45&h=a52724358e#t=30&end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/album/3253534/video/76979871?t=30&h=a52724358e#end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/user6321441/review/76979871/a52724358e?t=45#t=30&end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/user6321441/review/76979871/a52724358e?t=30#end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/moogaloop.swf?clip_id=76979871&t=45&h=a52724358e#t=30&end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/moogaloop.swf?clip_id=76979871&t=30&h=a52724358e#end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://staging.vimeo.com/moogaloop.swf?clip_id=76979871&t=45&h=a52724358e#t=30&end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://staging.vimeo.com/moogaloop.swf?clip_id=76979871&t=30&h=a52724358e#end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  ['https://player2.vimeo.com/video/76979871#t=', 'https://player.vimeo.com/video/76979871'],
  ['https://vimeo.com/76979871#t=', 'https://player.vimeo.com/video/76979871'],
  ['https://vimeo.com/m/76979871#t=', 'https://player.vimeo.com/video/76979871'],
  ['https://vimeo.com/manage/videos/76979871#t=', 'https://player.vimeo.com/video/76979871'],
  ['https://vimeo.com/channels/staffpicks/76979871#t=', 'https://player.vimeo.com/video/76979871'],
  [
    'https://vimeo.com/groups/shortfilms/videos/76979871#t=',
    'https://player.vimeo.com/video/76979871',
  ],
  [
    'https://vimeo.com/showcase/3253534/video/76979871#t=',
    'https://player.vimeo.com/video/76979871',
  ],
  ['https://vimeo.com/album/3253534/video/76979871#t=', 'https://player.vimeo.com/video/76979871'],
  [
    'https://vimeo.com/moogaloop.swf?clip_id=76979871#t=',
    'https://player.vimeo.com/video/76979871',
  ],
  [
    'https://staging.vimeo.com/moogaloop.swf?clip_id=76979871#t=',
    'https://player.vimeo.com/video/76979871',
  ],
  [
    'https://player2.vimeo.com/video/76979871?t=45#t=30&end=',
    'https://player.vimeo.com/video/76979871',
  ],
  ['https://player2.vimeo.com/video/76979871?t=30#end=', 'https://player.vimeo.com/video/76979871'],
  ['https://vimeo.com/76979871?t=45#t=30&end=', 'https://player.vimeo.com/video/76979871'],
  ['https://vimeo.com/76979871?t=30#end=', 'https://player.vimeo.com/video/76979871'],
  ['https://vimeo.com/m/76979871?t=45#t=30&end=', 'https://player.vimeo.com/video/76979871'],
  ['https://vimeo.com/m/76979871?t=30#end=', 'https://player.vimeo.com/video/76979871'],
  [
    'https://vimeo.com/manage/videos/76979871?t=45#t=30&end=',
    'https://player.vimeo.com/video/76979871',
  ],
  ['https://vimeo.com/manage/videos/76979871?t=30#end=', 'https://player.vimeo.com/video/76979871'],
  [
    'https://vimeo.com/channels/staffpicks/76979871?t=45#t=30&end=',
    'https://player.vimeo.com/video/76979871',
  ],
  [
    'https://vimeo.com/channels/staffpicks/76979871?t=30#end=',
    'https://player.vimeo.com/video/76979871',
  ],
  [
    'https://vimeo.com/groups/shortfilms/videos/76979871?t=45#t=30&end=',
    'https://player.vimeo.com/video/76979871',
  ],
  [
    'https://vimeo.com/groups/shortfilms/videos/76979871?t=30#end=',
    'https://player.vimeo.com/video/76979871',
  ],
  [
    'https://vimeo.com/showcase/3253534/video/76979871?t=45#t=30&end=',
    'https://player.vimeo.com/video/76979871',
  ],
  [
    'https://vimeo.com/showcase/3253534/video/76979871?t=30#end=',
    'https://player.vimeo.com/video/76979871',
  ],
  [
    'https://vimeo.com/album/3253534/video/76979871?t=45#t=30&end=',
    'https://player.vimeo.com/video/76979871',
  ],
  [
    'https://vimeo.com/album/3253534/video/76979871?t=30#end=',
    'https://player.vimeo.com/video/76979871',
  ],
  [
    'https://vimeo.com/moogaloop.swf?clip_id=76979871&t=45#t=30&end=',
    'https://player.vimeo.com/video/76979871',
  ],
  [
    'https://vimeo.com/moogaloop.swf?clip_id=76979871&t=30#end=',
    'https://player.vimeo.com/video/76979871',
  ],
  [
    'https://staging.vimeo.com/moogaloop.swf?clip_id=76979871&t=45#t=30&end=',
    'https://player.vimeo.com/video/76979871',
  ],
  [
    'https://staging.vimeo.com/moogaloop.swf?clip_id=76979871&t=30#end=',
    'https://player.vimeo.com/video/76979871',
  ],
  [
    'https://vimeo.com/76979871/a52724358e#t=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
  [
    'https://vimeo.com/76979871/a52724358e?t=45#t=30&end=',
    'https://player.vimeo.com/video/76979871?h=a52724358e',
  ],
]

const gluedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://player.vimeo.com/video/1183093083#t=4m16s?title=0&byline=0',
    'https://player.vimeo.com/video/1183093083#t=4m16s',
  ],
  [
    'https://player.vimeo.com/video/76979871#t=10s&end=15s?title=0',
    'https://player.vimeo.com/video/76979871#t=10s&end=15s',
  ],
  [
    'https://vimeo.com/76979871#end=2m3s&t=1m2s?title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/76979871/a52724358e#end=2m3s&t=1m2s?title=0',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/m/76979871#end=2m3s&t=1m2s?title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/manage/videos/76979871#end=2m3s&t=1m2s?title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://player.vimeo.com/video/76979871#end=2m3s&t=1m2s?title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  ['https://vimeo.com/76979871#t=1m2s?title=0', 'https://player.vimeo.com/video/76979871#t=1m2s'],
  [
    'https://vimeo.com/76979871/a52724358e#t=1m2s?title=0',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s',
  ],
  ['https://vimeo.com/m/76979871#t=1m2s?title=0', 'https://player.vimeo.com/video/76979871#t=1m2s'],
  [
    'https://vimeo.com/manage/videos/76979871#t=1m2s?title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s',
  ],
  [
    'https://player.vimeo.com/video/76979871#end=2m3s?title=0',
    'https://player.vimeo.com/video/76979871#end=2m3s',
  ],
  [
    'https://player2.vimeo.com/video/76979871#t=1m2s?title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s',
  ],
  [
    'https://player2.vimeo.com/video/76979871#end=2m3s&t=1m2s?title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/user170863801/review/76979871/a52724358e#t=1m2s?title=0',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s',
  ],
  [
    'https://vimeo.com/user170863801/review/76979871/a52724358e#end=2m3s&t=1m2s?title=0',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/channels/staff/76979871#t=1m2s?title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s',
  ],
  [
    'https://vimeo.com/channels/staff/76979871#end=2m3s&t=1m2s?title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/groups/motion/videos/76979871#t=1m2s?title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s',
  ],
  [
    'https://vimeo.com/groups/motion/videos/76979871#end=2m3s&t=1m2s?title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/showcase/5371408/video/76979871#t=1m2s?title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s',
  ],
  [
    'https://vimeo.com/showcase/5371408/video/76979871#end=2m3s&t=1m2s?title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://vimeo.com/album/5371408/video/76979871#t=1m2s?title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s',
  ],
  [
    'https://vimeo.com/album/5371408/video/76979871#end=2m3s&t=1m2s?title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m?title=0',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m',
  ],
  [
    'https://player.vimeo.com/video/76979871?h=a52724358e#end=2m3s&t=1m2s?title=0',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s&end=2m3s',
  ],
  [
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s&end=2m3s?title=0',
    'https://player.vimeo.com/video/76979871?h=a52724358e#t=1m2s&end=2m3s',
  ],
  [
    'https://player.vimeo.com/video/76979871?h=a52724358e#end=2m3s?title=0',
    'https://player.vimeo.com/video/76979871?h=a52724358e#end=2m3s',
  ],
  [
    'https://vimeo.com/moogaloop.swf?clip_id=76979871#t=1m2s?title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s',
  ],
  [
    'https://vimeo.com/moogaloop.swf?clip_id=76979871#end=2m3s&t=1m2s?title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://staging.vimeo.com/moogaloop.swf?clip_id=76979871#t=1m2s?title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s',
  ],
  [
    'https://staging.vimeo.com/moogaloop.swf?clip_id=76979871#end=2m3s&t=1m2s?title=0',
    'https://player.vimeo.com/video/76979871#t=1m2s&end=2m3s',
  ],
  [
    'https://player.vimeo.com/video/1137797058?h=caea4b7989?autoplay=1',
    'https://player.vimeo.com/video/1137797058?h=caea4b7989',
  ],
  [
    'https://player.vimeo.com/video/549542132?discover=1?h=05587309f6&dnt=1',
    'https://player.vimeo.com/video/549542132?h=05587309f6',
  ],
  [
    'https://player.vimeo.com/video/791282495?loop=1?dnt=0',
    'https://player.vimeo.com/video/791282495?loop=1',
  ],
  [
    'https://vimeo.com/1110171132/1fff74ba45#t=0m2s&end=1m04s?share=copy',
    'https://player.vimeo.com/video/1110171132?h=1fff74ba45#t=0m2s&end=1m04s',
  ],
  [
    'https://player.vimeo.com/video/146124218#t=5s?autoplay=1?title=0',
    'https://player.vimeo.com/video/146124218#t=5s',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://player.vimeo.com/video/76979871?loop=1', 'https://vimeo.com/76979871'],
  ['https://player.vimeo.com/video/76979871?h=a52724358e', 'https://vimeo.com/76979871/a52724358e'],
  ['https://vimeo.com/76979871/a52724358e?t=30', 'https://vimeo.com/76979871/a52724358e'],
  ['https://vimeo.com/showcase/5371408/embed', 'https://vimeo.com/showcase/5371408'],
  ['https://vimeo.com/event/4250496/embed', 'https://vimeo.com/event/4250496'],
  [
    'https://vimeo.com/event/4936964/embed/8e4964f838',
    'https://vimeo.com/event/4936964/8e4964f838',
  ],
]

const variantMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://vimeo.com/event/4936964/embed/8e4964f838',
    'https://vimeo.com/event/4936964/embed/8e4964f838',
  ],
]

describe('vimeo', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(vimeo, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(vimeo.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(vimeo, [value, expected], false)
  })

  it.each(spellingMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(vimeo, [value, expected], false)
  })

  it.each(timeMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(vimeo, [value, expected], false)
  })

  it.each(gluedMainUrlCases)('should split %s at its second ?', (value, expected) => {
    expectMainUrl(vimeo, [value, expected], true)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(vimeo.getPageUrl(value)).toBe(expected)
  })

  it.each(variantMainUrlCases)('should build %s back through its variant', (value, expected) => {
    const read = vimeo.readUrl(value)
    const select = (row: NonNullable<typeof read>['row']) => row.variant === read?.row.variant

    expect(read && vimeo.buildUrl(read.key, read.values, { select })).toBe(expected)
  })

  it('should build a public event by default', () => {
    expect(vimeo.buildUrl('event', { eventId: '4936964', h: '8e4964f838' })).toBe(
      'https://vimeo.com/event/4936964/embed',
    )
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(vimeo, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(vimeo, [value, expected], true)
    })
  })
})
