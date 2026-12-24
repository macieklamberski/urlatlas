import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { channel9 } from './channel9.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://learn-video.azurefd.net/vod/player?show=azure-friday&ep=introducing-azure-analysis-services',
    'episode',
    { show: 'azure-friday', episode: 'introducing-azure-analysis-services' },
  ],
  [
    'https://learn.microsoft.com/_themes/docs.theme/master/en-us/_themes/global/video-embed-one-stream.html?show=azure-friday&ep=introducing-azure-analysis-services',
    'episode',
    {
      scheme: 'https',
      host: 'learn.microsoft.com',
      locale: 'en-us',
      show: 'azure-friday',
      episode: 'introducing-azure-analysis-services',
    },
  ],
  [
    'https://docs.microsoft.com/_themes/docs.theme/master/en-us/_themes/global/video-embed.html?show=azure-friday&ep=introducing-azure-analysis-services',
    'episode',
    {
      scheme: 'https',
      host: 'docs.microsoft.com',
      locale: 'en-us',
      show: 'azure-friday',
      episode: 'introducing-azure-analysis-services',
    },
  ],
  [
    'https://aka.ms/docs/player?show=azure-friday&ep=introducing-azure-analysis-services',
    'episode',
    { show: 'azure-friday', episode: 'introducing-azure-analysis-services' },
  ],
  [
    'https://learn.microsoft.com/en-us/shows/azure-friday/introducing-azure-analysis-services/player',
    'episode',
    {
      scheme: 'https',
      host: 'learn.microsoft.com',
      locale: 'en-us',
      show: 'azure-friday',
      episode: 'introducing-azure-analysis-services',
    },
  ],
  [
    'https://learn.microsoft.com/shows/azure-friday/introducing-azure-analysis-services/player',
    'episode',
    {
      scheme: 'https',
      host: 'learn.microsoft.com',
      show: 'azure-friday',
      episode: 'introducing-azure-analysis-services',
    },
  ],
  [
    'https://learn.microsoft.com/en-us/shows/azure-friday/introducing-azure-analysis-services',
    'episode',
    {
      scheme: 'https',
      host: 'learn.microsoft.com',
      locale: 'en-us',
      show: 'azure-friday',
      episode: 'introducing-azure-analysis-services',
    },
  ],
  [
    'https://docs.microsoft.com/shows/azure-friday/introducing-azure-analysis-services',
    'episode',
    {
      scheme: 'https',
      host: 'docs.microsoft.com',
      show: 'azure-friday',
      episode: 'introducing-azure-analysis-services',
    },
  ],
  [
    'https://learn-video.azurefd.net/vod/player?ev=build-2017&session=t6064',
    'session',
    { event: 'build', edition: '2017', session: 't6064' },
  ],
  [
    'https://aka.ms/docs/player?ev=build-2017&session=t6064',
    'session',
    { event: 'build', edition: '2017', session: 't6064' },
  ],
  [
    'https://learn.microsoft.com/en-us/events/build/2017/t6064/player',
    'session',
    {
      scheme: 'https',
      host: 'learn.microsoft.com',
      locale: 'en-us',
      event: 'build',
      edition: '2017',
      session: 't6064',
    },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  // A show's player URL with no episode reads as an episode named `player`, which Learn answers
  // with 404. A route word is no value a check refuses, so the read stays shallow.
  [
    'https://channel9.msdn.com/Shows/Azure-Friday/player',
    'episode',
    { show: 'Azure-Friday', episode: 'player' },
  ],
  [
    'https://channel9.msdn.com/Shows/Azure-Friday/Introducing-Azure-Analysis-Services/player',
    'episode',
    { show: 'Azure-Friday', episode: 'Introducing-Azure-Analysis-Services' },
  ],
  [
    'https://channel9.msdn.com/Blogs/one-dev-minute/what-is-mlops--one-dev-question/player',
    'episode',
    { show: 'one-dev-minute', episode: 'what-is-mlops--one-dev-question' },
  ],
  [
    'https://channel9.msdn.com/Series/aspnetmonsters/ASPNET-Monsters-78-Azure-Functions-with-Chris-Anderson/player',
    'episode',
    {
      show: 'aspnetmonsters',
      episode: 'ASPNET-Monsters-78-Azure-Functions-with-Chris-Anderson',
    },
  ],
  [
    'https://channel9.msdn.com/Shows/Azure-Friday/Introducing-Azure-Analysis-Services',
    'episode',
    { show: 'Azure-Friday', episode: 'Introducing-Azure-Analysis-Services' },
  ],
  [
    'https://channel9.msdn.com/SHOWS/Azure-Friday/An-Episode/PLAYER',
    'episode',
    { show: 'Azure-Friday', episode: 'An-Episode' },
  ],
  [
    'https://channel9.msdn.com/Shows/Azure-Friday/An-Episode/player/',
    'episode',
    { show: 'Azure-Friday', episode: 'An-Episode' },
  ],
  [
    'https://channel9.msdn.com/Events/Build/2017/T6064/player',
    'session',
    { event: 'Build', edition: '2017', session: 'T6064' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://channel9.msdn.com/Feeds/Azure-Friday/An-Episode/player',
  'https://channel9.msdn.com/Shows/Azure-Friday/An-Episode/extra/player',
  'https://learn.microsoft.com/xx-xx-xx/shows/azure-friday/an-episode',
  'https://learn-video.azurefd.net/vod/player?show=azure-friday',
  'https://evil.test/Shows/Azure-Friday/An-Episode/player',
  'https://channel9.msdn.com.evil.test/Shows/Azure-Friday/An-Episode/player',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://learn.microsoft.com/_themes/docs.theme/master/en-us/_themes/global/video-embed-one-stream.html?show=azure-friday&ep=introducing-azure-analysis-services',
    'https://learn-video.azurefd.net/vod/player?show=azure-friday&ep=introducing-azure-analysis-services',
  ],
  [
    'https://learn-video.azurefd.net/vod/player?show=azure-friday&ep=introducing-azure-analysis-services&autoplay=true#time=01:00',
    'https://learn-video.azurefd.net/vod/player?show=azure-friday&ep=introducing-azure-analysis-services#time=01:00',
  ],
  [
    'https://learn.microsoft.com/en-us/events/build/2017/t6064/player',
    'https://learn-video.azurefd.net/vod/player?ev=build-2017&session=t6064',
  ],
  [
    'https://learn.microsoft.com/events/net-fringe/net-fringe-2016/net-fringe-2016/player',
    'https://learn-video.azurefd.net/vod/player?ev=net-fringe-net-fringe-2016&session=net-fringe-2016',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://channel9.msdn.com/Shows/Azure-Friday/Introducing-Azure-Analysis-Services/player?format=html5',
    'https://learn-video.azurefd.net/vod/player?show=Azure-Friday&ep=Introducing-Azure-Analysis-Services',
  ],
  [
    'https://channel9.msdn.com/Shows/Going+Deep/Inside-Windows-8/player',
    'https://learn-video.azurefd.net/vod/player?show=Going%2BDeep&ep=Inside-Windows-8',
  ],
  [
    'https://channel9.msdn.com/Shows/Azure%26Friends/An-Episode/player',
    'https://learn-video.azurefd.net/vod/player?show=Azure%26Friends&ep=An-Episode',
  ],
  [
    'https://channel9.msdn.com/Events/Build/2017/T6064/player',
    'https://learn-video.azurefd.net/vod/player?ev=Build-2017&session=T6064',
  ],
  [
    'https://channel9.msdn.com/Events/NET-Fringe/NET-Fringe-2016/NET-Fringe-2016/player',
    'https://learn-video.azurefd.net/vod/player?ev=NET-Fringe-NET-Fringe-2016&session=NET-Fringe-2016',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://channel9.msdn.com/Shows/Azure-Friday/Introducing-Azure-Analysis-Services/player',
    'https://learn.microsoft.com/shows/Azure-Friday/Introducing-Azure-Analysis-Services',
  ],
]

describe('channel9', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(channel9, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(channel9.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(channel9, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(channel9.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(channel9, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(channel9, [value, expected], true)
    })
  })

  it('should build a session whose edition holds a hyphen', () => {
    const values = {
      event: 'net-fringe',
      edition: 'net-fringe-2016',
      session: 'net-fringe-2016',
    }

    expect(channel9.buildUrl('session', values)).toBe(
      'https://learn-video.azurefd.net/vod/player?ev=net-fringe-net-fringe-2016&session=net-fringe-2016',
    )
  })
})
