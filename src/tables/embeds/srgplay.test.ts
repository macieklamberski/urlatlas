import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { srgplay } from './srgplay.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://www.srf.ch/play/embed?urn=urn:srf:video:cfb39f35-b1f7-4937-a806-68bea0e611d3',
    'video',
    { id: 'cfb39f35-b1f7-4937-a806-68bea0e611d3' },
  ],
  [
    'https://www.srf.ch/play/embed?urn=urn:srf:ais:video:b47f4c3d-890a-4fe7-beb4-9a99e995d8c1',
    'media',
    { srfUrn: 'urn:srf:ais:video:b47f4c3d-890a-4fe7-beb4-9a99e995d8c1' },
  ],
  ['https://www.rts.ch/play/embed?urn=urn:rts:video:5590499', 'video', { id: '5590499' }],
  [
    'https://www.rsi.ch/play/embed?urn=urn:rsi:audio:b47f4c3d-890a-4fe7-beb4-9a99e995d8c1',
    'media',
    { rsiUrn: 'urn:rsi:audio:b47f4c3d-890a-4fe7-beb4-9a99e995d8c1' },
  ],
  [
    'https://www.rts.ch/play/embed?urn=urn:rts:audio:9251ae9e-8d9f-3694-b965-f8d40ffee552',
    'media',
    { rtsUrn: 'urn:rts:audio:9251ae9e-8d9f-3694-b965-f8d40ffee552' },
  ],
  [
    'https://tp.srgssr.ch/p/rts/embed?urn=urn:rts:audio:9251ae9e-8d9f-3694-b965-f8d40ffee552',
    'media',
    {
      unit: 'rts',
      route: 'embed',
      rtsUrn: 'urn:rts:audio:9251ae9e-8d9f-3694-b965-f8d40ffee552',
    },
  ],
  [
    'https://www.rtr.ch/play/embed?urn=urn:rtr:audio:347260e5-a3e7-3ba0-8367-8ce3f1a03efc',
    'media',
    { rtrUrn: 'urn:rtr:audio:347260e5-a3e7-3ba0-8367-8ce3f1a03efc' },
  ],
  [
    'https://tp.srgssr.ch/p/rtr/embed?urn=urn:rtr:audio:347260e5-a3e7-3ba0-8367-8ce3f1a03efc',
    'media',
    {
      unit: 'rtr',
      route: 'embed',
      rtrUrn: 'urn:rtr:audio:347260e5-a3e7-3ba0-8367-8ce3f1a03efc',
    },
  ],
  [
    'https://www.rtr.ch/play/embed?urn=urn:rtr:video:4096750a-35ed-46e4-a367-007096fd0167',
    'video',
    { id: '4096750a-35ed-46e4-a367-007096fd0167' },
  ],
  [
    'https://tp.srgssr.ch/p/srf/embed?urn=urn:srf:video:cfb39f35-b1f7-4937-a806-68bea0e611d3&start=',
    'video',
    { unit: 'srf', route: 'embed', id: 'cfb39f35-b1f7-4937-a806-68bea0e611d3' },
  ],
  [
    'https://tp.srgssr.ch/p/srf?urn=urn:srf:video:9d7b27a9-8178-48f2-ac15-8e4169987f3e',
    'video',
    { unit: 'srf', id: '9d7b27a9-8178-48f2-ac15-8e4169987f3e' },
  ],
  [
    'https://tp.srgssr.ch/p/srf/zzz/x/y?urn=urn:srf:video:9d7b27a9-8178-48f2-ac15-8e4169987f3e',
    'video',
    { unit: 'srf', id: '9d7b27a9-8178-48f2-ac15-8e4169987f3e' },
  ],
  [
    'https://tp.srgssr.ch/p/srf/embed?urn=urn:srf:ais:video:b47f4c3d-890a-4fe7-beb4-9a99e995d8c1',
    'media',
    {
      unit: 'srf',
      route: 'embed',
      srfUrn: 'urn:srf:ais:video:b47f4c3d-890a-4fe7-beb4-9a99e995d8c1',
    },
  ],
  [
    'https://tp.srgssr.ch/p/rsi/embed?urn=urn:rsi:audio:b47f4c3d-890a-4fe7-beb4-9a99e995d8c1',
    'media',
    {
      unit: 'rsi',
      route: 'embed',
      rsiUrn: 'urn:rsi:audio:b47f4c3d-890a-4fe7-beb4-9a99e995d8c1',
    },
  ],
  [
    'https://www.srf.ch/play/tv/hinter-den-hecken/video/wohngarten-in-lanterswil-tg-staffel-2-folge-10?urn=urn:srf:video:cfb39f35-b1f7-4937-a806-68bea0e611d3',
    'video',
    {
      show: 'hinter-den-hecken',
      slug: 'wohngarten-in-lanterswil-tg-staffel-2-folge-10',
      id: 'cfb39f35-b1f7-4937-a806-68bea0e611d3',
    },
  ],
  [
    'https://www.srf.ch/play/tv/popupvideoplayer?id=09c4a927-c156-46b7-8f53-c6a6302bfd88&startTime=22.597',
    'video',
    { id: '09c4a927-c156-46b7-8f53-c6a6302bfd88', startTime: '22.597' },
  ],
  ['https://www.rts.ch/play/tv/popupvideoplayer?id=5590499', 'video', { id: '5590499' }],
  [
    'https://www.rsi.ch/play/tv/prima-ora/video/la-giornata-internazionale-del-bastone-bianco?urn=urn:rsi:video:3200892',
    'video',
    { show: 'prima-ora', slug: 'la-giornata-internazionale-del-bastone-bianco', id: '3200892' },
  ],
  ['https://www.rsi.ch/play/tv/popupvideoplayer?id=4260338', 'video', { id: '4260338' }],
  [
    'http://www.srf.ch/player/tv/tagesschau--vom-19-07-2013/videoembed/g20-will-steuerschlupfloecher-stopfen?id=620986d4-4b67-4c35-9be7-e80ef4baa706&mode=embed',
    'video',
    {
      show: 'tagesschau--vom-19-07-2013',
      slug: 'g20-will-steuerschlupfloecher-stopfen',
      id: '620986d4-4b67-4c35-9be7-e80ef4baa706',
    },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://srf.ch/play/embed?urn=urn:srf:video:cfb39f35-b1f7-4937-a806-68bea0e611d3',
    'video',
    { id: 'cfb39f35-b1f7-4937-a806-68bea0e611d3' },
  ],
  ['https://www.rts.ch/play/embed/?urn=urn:rts:video:5590499', 'video', { id: '5590499' }],
  [
    'https://www.srf.ch/PLAY/EMBED?urn=urn:srf:video:cfb39f35-b1f7-4937-a806-68bea0e611d3',
    'video',
    { id: 'cfb39f35-b1f7-4937-a806-68bea0e611d3' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://tp.srgssr.ch/p/swi/embed?urn=urn:swi:video:cfb39f35-b1f7-4937-a806-68bea0e611d3',
  'https://tp.srgssr.ch/p/srf/embed?urn=urn:zzz:video:cfb39f35-b1f7-4937',
  'https://tp.srgssr.ch/p/srf/embed?urn=cfb39f35-b1f7-4937',
  'https://tp.srgssr.ch/p/srf/embed',
  'https://tp.srgssr.ch/p/swi/x/y?urn=urn:swi:video:cfb39f35-b1f7-4937-a806-68bea0e611d3',
  'https://tp.srgssr.ch/play/tv/popupvideoplayer?id=09c4a927-c156-46b7-8f53-c6a6302bfd88',
  'https://www.srf.ch/play/embedded?urn=urn:srf:video:cfb39f35-b1f7-4937-a806-68bea0e611d3',
  'https://www.srf.ch/x/play/embed?urn=urn:srf:video:cfb39f35-b1f7-4937-a806-68bea0e611d3',
  'https://www.srf.ch/play/tv/popupvideoplayer',
  'https://www.srf.ch/play/tv',
  'https://www.rts.ch/embed/',
  'https://www.tsr.ch/v/embed/',
  'https://download-media.srf.ch/world/audio/2014/03/episode.mp3',
  'https://srf.ch.evil.test/play/embed?urn=urn:srf:video:cfb39f35-b1f7-4937-a806-68bea0e611d3',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.rsi.ch/play/tv/popupvideoplayer?id=4260338',
    'https://www.rsi.ch/play/embed?urn=urn:rsi:video:4260338',
  ],
  [
    'https://tp.srgssr.ch/p/srf/zzz/x/y?urn=urn:srf:video:9d7b27a9-8178-48f2-ac15-8e4169987f3e',
    'https://www.srf.ch/play/embed?urn=urn:srf:video:9d7b27a9-8178-48f2-ac15-8e4169987f3e',
  ],
  [
    'https://tp.srgssr.ch/p/srf/embed?urn=urn:srf:video:cfb39f35-b1f7-4937-a806-68bea0e611d3&start=',
    'https://www.srf.ch/play/embed?urn=urn:srf:video:cfb39f35-b1f7-4937-a806-68bea0e611d3',
  ],
  [
    'https://tp.srgssr.ch/p/srf/portal-detail?urn=urn%3Asrf%3Avideo%3A9d7b27a9-8178-48f2-ac15-8e4169987f3e&autoplay=true&start=0',
    'https://www.srf.ch/play/embed?urn=urn:srf:video:9d7b27a9-8178-48f2-ac15-8e4169987f3e',
  ],
  [
    'https://tp.srgssr.ch/p/srf/embed?urn=urn:rts:video:a15ce9d3-7446-3deb-a710-70bddfd5239c',
    'https://www.rts.ch/play/embed?urn=urn:rts:video:a15ce9d3-7446-3deb-a710-70bddfd5239c',
  ],
  [
    'https://tp.srgssr.ch/p/rtr/embed?urn=urn:rtr:video:4096750a-35ed-46e4-a367-007096fd0167',
    'https://www.rtr.ch/play/embed?urn=urn:rtr:video:4096750a-35ed-46e4-a367-007096fd0167',
  ],
  [
    'https://tp.srgssr.ch/p/rsi/embed?urn=urn:rsi:audio:b47f4c3d-890a-4fe7-beb4-9a99e995d8c1',
    'https://www.rsi.ch/play/embed?urn=urn:rsi:audio:b47f4c3d-890a-4fe7-beb4-9a99e995d8c1',
  ],
  [
    'https://tp.srgssr.ch/p/rts/embed?urn=urn:rts:audio:9251ae9e-8d9f-3694-b965-f8d40ffee552',
    'https://www.rts.ch/play/embed?urn=urn:rts:audio:9251ae9e-8d9f-3694-b965-f8d40ffee552',
  ],
  [
    'https://tp.srgssr.ch/p/rtr/embed?urn=urn:rtr:audio:347260e5-a3e7-3ba0-8367-8ce3f1a03efc',
    'https://www.rtr.ch/play/embed?urn=urn:rtr:audio:347260e5-a3e7-3ba0-8367-8ce3f1a03efc',
  ],
  [
    'https://www.rsi.ch/play/tv/-/video/-?urn=urn:rsi:video:3200892',
    'https://www.rsi.ch/play/embed?urn=urn:rsi:video:3200892',
  ],
  [
    'https://www.rts.ch/play/embed?urn=urn:rts:video:5590499&subdivisions=false&autoPlay=true',
    'https://www.rts.ch/play/embed?urn=urn:rts:video:5590499',
  ],
  [
    'https://www.srf.ch/play/tv/-/video/-?urn=urn:srf:video:cfb39f35-b1f7-4937-a806-68bea0e611d3',
    'https://www.srf.ch/play/embed?urn=urn:srf:video:cfb39f35-b1f7-4937-a806-68bea0e611d3',
  ],
  [
    'https://www.srf.ch/play/tv/popupvideoplayer?id=09c4a927-c156-46b7-8f53-c6a6302bfd88&startTime=22.597',
    'https://www.srf.ch/play/embed?urn=urn:srf:video:09c4a927-c156-46b7-8f53-c6a6302bfd88&startTime=22.597',
  ],
  [
    'https://www.rtr.ch/play/tv/popupvideoplayer?id=4096750a-35ed-46e4-a367-007096fd0167',
    'https://www.rtr.ch/play/embed?urn=urn:rtr:video:4096750a-35ed-46e4-a367-007096fd0167',
  ],
  [
    'http://www.srf.ch/player/tv/tagesschau--vom-19-07-2013/videoembed/g20-will-steuerschlupfloecher-stopfen?id=620986d4-4b67-4c35-9be7-e80ef4baa706&mode=embed',
    'https://www.srf.ch/play/embed?urn=urn:srf:video:620986d4-4b67-4c35-9be7-e80ef4baa706',
  ],
  [
    'http://www.sf.tv/videoplayer/embed/8a968c8a-f925-4167-97c6-328efb6b171a',
    'https://www.srf.ch/play/embed?urn=urn:srf:video:8a968c8a-f925-4167-97c6-328efb6b171a',
  ],
  [
    'http://www.sf.tv/videoplayer/embed/664db893-90ae-4f69-913d-ad2b6960cbb2&live=false',
    'https://www.srf.ch/play/embed?urn=urn:srf:video:664db893-90ae-4f69-913d-ad2b6960cbb2',
  ],
  [
    'http://videoportal.sf.tv/video?id=8a968c8a-f925-4167-97c6-328efb6b171a',
    'https://www.srf.ch/play/embed?urn=urn:srf:video:8a968c8a-f925-4167-97c6-328efb6b171a',
  ],
]

const shortLinkMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.rts.ch/embed/FtP4', 'https://www.rts.ch/embed/FtP4'],
  ['http://www.tsr.ch/embed/FtP4', 'https://www.rts.ch/embed/FtP4'],
  ['https://www.tsr.ch/embed/FtP4', 'https://www.rts.ch/embed/FtP4'],
  ['http://www.tsr.ch/embed/FvR6', 'https://www.rts.ch/embed/FvR6'],
  ['http://www.tsr.ch/v/embed/DqYk', 'https://www.rts.ch/embed/DqYk'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://srf.ch/play/embed?urn=urn:srf:ais:video:b47f4c3d-890a-4fe7-beb4-9a99e995d8c1',
    'https://www.srf.ch/play/embed?urn=urn:srf:ais:video:b47f4c3d-890a-4fe7-beb4-9a99e995d8c1',
  ],
  [
    'https://www.rts.ch/play/embed/?urn=urn:rts:video:5590499',
    'https://www.rts.ch/play/embed?urn=urn:rts:video:5590499',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.srf.ch/play/embed?urn=urn:srf:video:cfb39f35-b1f7-4937-a806-68bea0e611d3',
    'https://www.srf.ch/play/tv/-/video/-?urn=urn:srf:video:cfb39f35-b1f7-4937-a806-68bea0e611d3',
  ],
  [
    'https://tp.srgssr.ch/p/rts/embed?urn=urn:rts:video:5590499',
    'https://www.rts.ch/play/tv/-/video/-?urn=urn:rts:video:5590499',
  ],
]

const variantMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.rts.ch/play/embed?urn=urn:rts:video:123',
    'https://www.rts.ch/play/embed?urn=urn:rts:video:123',
  ],
  [
    'https://www.rsi.ch/play/tv/popupvideoplayer?id=123',
    'https://www.rsi.ch/play/embed?urn=urn:rsi:video:123',
  ],
  [
    'https://www.rtr.ch/play/embed?urn=urn:rtr:video:123',
    'https://www.rtr.ch/play/embed?urn=urn:rtr:video:123',
  ],
]

describe('srgplay', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(srgplay, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(srgplay.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(srgplay, [value, expected], false)
  })

  it.each(shortLinkMainUrlCases)(
    'should write the short code %s as its main URL',
    (value, expected) => {
      expectMainUrl(srgplay, [value, expected], false)
    },
  )

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(srgplay.getPageUrl(value)).toBe(expected)
  })

  it('should build the embed of a video urn', () => {
    const value = { id: 'cfb39f35-b1f7-4937-a806-68bea0e611d3' }
    const expected =
      'https://www.srf.ch/play/embed?urn=urn:srf:video:cfb39f35-b1f7-4937-a806-68bea0e611d3'

    expect(srgplay.buildUrl('video', value)).toBe(expected)
  })

  it('should build the embed of a urn on the host of its unit', () => {
    const value = { rsiUrn: 'urn:rsi:audio:b47f4c3d-890a-4fe7-beb4-9a99e995d8c1' }
    const expected =
      'https://www.rsi.ch/play/embed?urn=urn:rsi:audio:b47f4c3d-890a-4fe7-beb4-9a99e995d8c1'

    expect(srgplay.buildUrl('media', value)).toBe(expected)
  })

  it.each(variantMainUrlCases)('should build %s back through its variant', (value, expected) => {
    const read = srgplay.readUrl(value)
    const select = (row: NonNullable<typeof read>['row']) => row.variant === read?.row.variant

    expect(read && srgplay.buildUrl(read.key, read.values, { select })).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(srgplay, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(srgplay, [value, expected], true)
    })
  })
})
