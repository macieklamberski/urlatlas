import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { listennotes } from './listennotes.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://www.listennotes.com/embedded/e/698f97a6d5eb47e0a2ebbfa52b008065/',
    'episode',
    { episodeId: '698f97a6d5eb47e0a2ebbfa52b008065' },
  ],
  [
    'https://www.listennotes.com/zh-hant/embedded/e/77b8e0f907f945a29a64f0ef7c43c822/',
    'episode',
    { locale: 'zh-hant', episodeId: '77b8e0f907f945a29a64f0ef7c43c822' },
  ],
  [
    'https://www.listennotes.com/podcasts/nokia-chronicles/david-wood-symbian-psion-XGD3Cq8pn9j/embed/',
    'episode',
    { podcastSlug: 'nokia-chronicles', episode: 'david-wood-symbian-psion-XGD3Cq8pn9j' },
  ],
  [
    'https://www.listennotes.com/podcasts/the-brighton-parkast/jj-allaire-open-source-JyKXirZS4nc/embed/?t=60',
    'episode',
    {
      podcastSlug: 'the-brighton-parkast',
      episode: 'jj-allaire-open-source-JyKXirZS4nc',
      t: '60',
    },
  ],
  [
    'https://www.listennotes.com/fil/podcasts/nokia-chronicles/david-wood-symbian-psion-XGD3Cq8pn9j/embed/',
    'episode',
    {
      locale: 'fil',
      podcastSlug: 'nokia-chronicles',
      episode: 'david-wood-symbian-psion-XGD3Cq8pn9j',
    },
  ],
  [
    'https://www.listennotes.com/podcasts/song-exploder-hrishikesh-hirway-Ut3fuw2xdYv/embed/',
    'podcast',
    { podcast: 'song-exploder-hrishikesh-hirway-Ut3fuw2xdYv' },
  ],
  [
    'https://www.listennotes.com/podcasts/chayil-boss-preye-ombu-8-Y3d15vBA2/embed/',
    'podcast',
    { podcast: 'chayil-boss-preye-ombu-8-Y3d15vBA2' },
  ],
  [
    'https://www.listennotes.com/podcast-clips/cm-113-priya-parker-on-designing-better-meetings--QRZ_agez1A/embed/',
    'clip',
    { clip: 'cm-113-priya-parker-on-designing-better-meetings--QRZ_agez1A' },
  ],
  [
    'https://www.listennotes.com/clips/cm-113-priya-parker-on-designing-better-meetings--QRZ_agez1A/embed/',
    'clip',
    { clip: 'cm-113-priya-parker-on-designing-better-meetings--QRZ_agez1A' },
  ],
  [
    'https://www.listennotes.com/listen/ukraine-war-podcasts-tHhD6dlXSo8/podcasts/embed/',
    'playlist',
    { playlist: 'ukraine-war-podcasts-tHhD6dlXSo8', list: 'podcasts' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://listennotes.com/podcasts/nokia-chronicles/david-wood-symbian-psion-XGD3Cq8pn9j/embed/',
    'episode',
    { podcastSlug: 'nokia-chronicles', episode: 'david-wood-symbian-psion-XGD3Cq8pn9j' },
  ],
  [
    'https://www.listennotes.com/PODCASTS/nokia-chronicles/david-wood-symbian-psion-XGD3Cq8pn9j/EMBED/',
    'episode',
    { podcastSlug: 'nokia-chronicles', episode: 'david-wood-symbian-psion-XGD3Cq8pn9j' },
  ],
  [
    'https://www.listennotes.com/podcasts/song-exploder-hrishikesh-hirway-Ut3fuw2xdYv/embed',
    'podcast',
    { podcast: 'song-exploder-hrishikesh-hirway-Ut3fuw2xdYv' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.listennotes.com/podcasts/switched-on-pop-vulture-YAyMJOkLo-7/',
  'https://www.listennotes.com/podcasts/nokia-chronicles/david-wood-symbian-psion-XGD3Cq8pn9j/',
  'https://www.listennotes.com/playlists/altacities-ulimv5yN7ZW/podcasts/',
  'https://www.listennotes.com/listen/altacities-ulimv5yN7ZW/podcasts/',
  'https://www.listennotes.com/embedded/e/',
  'https://www.listennotes.com/embedded/x/698f97a6d5eb47e0a2ebbfa52b008065/',
  'https://www.listennotes.com/shared/e/698f97a6d5eb47e0a2ebbfa52b008065/',
  'https://www.listennotes.com/channels/switched-on-pop-vulture-YAyMJOkLo-7/embed/',
  'https://www.listennotes.com/podcasts/songexploder/embed/',
  'https://www.listennotes.com/abc/podcasts/nokia-chronicles/david-wood-symbian-psion-XGD3Cq8pn9j/embed/',
  'https://evil.test/podcasts/nokia-chronicles/david-wood-symbian-psion-XGD3Cq8pn9j/embed/',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.listennotes.com/fr/podcasts/le-bulleur/le-bulleur-pr%C3%A9sente-l7X8Jt3oiZ1/embed/',
    'https://www.listennotes.com/podcasts/le-bulleur/le-bulleur-pr%C3%A9sente-l7X8Jt3oiZ1/embed/',
  ],
  [
    'https://www.listennotes.com/podcasts/the-brighton-parkast/jj-allaire-open-source-JyKXirZS4nc/embed/?t=60&ref=paradoxpairs.com',
    'https://www.listennotes.com/podcasts/the-brighton-parkast/jj-allaire-open-source-JyKXirZS4nc/embed/?t=60',
  ],
  [
    'https://www.listennotes.com/podcasts/na-het-applaus/rijnmond-big-band-show-maar-7rAmdhfoxbl/embed/#?secret=sGUUoUmeUf',
    'https://www.listennotes.com/podcasts/na-het-applaus/rijnmond-big-band-show-maar-7rAmdhfoxbl/embed/',
  ],
  [
    'https://www.listennotes.com/zh-hant/embedded/e/77b8e0f907f945a29a64f0ef7c43c822/?t=60',
    'https://www.listennotes.com/embedded/e/77b8e0f907f945a29a64f0ef7c43c822/?t=60',
  ],
  [
    'https://www.listennotes.com/clips/cm-113-priya-parker-on-designing-better-meetings--QRZ_agez1A/embed/?t=60',
    'https://www.listennotes.com/podcast-clips/cm-113-priya-parker-on-designing-better-meetings--QRZ_agez1A/embed/',
  ],
  [
    'https://www.listennotes.com/listen/ukraine-war-podcasts-tHhD6dlXSo8/podcasts/embed/?sort_type=recent_published_first',
    'https://www.listennotes.com/listen/ukraine-war-podcasts-tHhD6dlXSo8/podcasts/embed/',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://listennotes.com/podcasts/nokia-chronicles/david-wood-symbian-psion-XGD3Cq8pn9j/embed',
    'https://www.listennotes.com/podcasts/nokia-chronicles/david-wood-symbian-psion-XGD3Cq8pn9j/embed/',
  ],
  [
    'https://www.listennotes.com/PODCASTS/nokia-chronicles/david-wood-symbian-psion-XGD3Cq8pn9j/EMBED/',
    'https://www.listennotes.com/podcasts/nokia-chronicles/david-wood-symbian-psion-XGD3Cq8pn9j/embed/',
  ],
]

describe('listennotes', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(listennotes, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(listennotes.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(listennotes, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(listennotes, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(listennotes, [value, expected], true)
    })
  })
})
