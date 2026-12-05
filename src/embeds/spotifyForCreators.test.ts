import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { spotifyForCreators as spotifyForCreatorsPlatform } from '../platforms/spotifyForCreators.js'
import { spotifyForCreators } from './spotifyForCreators.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://creators.spotify.com/pod/profile/axiomwellness/embed/episodes/Setting-Intentions-e11vvkq',
    'episode',
    { show: 'axiomwellness', episode: 'Setting-Intentions-e11vvkq' },
  ],
  [
    'https://creators.spotify.com/pod/profile/angelo-irano/embed/episodes/Il-bias-dellancoraggio-e26o3s7/a-aa3s36i',
    'episode',
    { show: 'angelo-irano', episode: 'Il-bias-dellancoraggio-e26o3s7', audioId: 'a-aa3s36i' },
  ],
  [
    'https://podcasters.spotify.com/pod/show/myshow/embed/episodes/my-title-e123',
    'episode',
    { show: 'myshow', episode: 'my-title-e123' },
  ],
  [
    'https://anchor.fm/axiomwellness/embed/episodes/Setting-Intentions-e11vvkq',
    'episode',
    { show: 'axiomwellness', episode: 'Setting-Intentions-e11vvkq' },
  ],
  [
    'https://anchor.fm/somethingsomethingpodcast/episodes/Something-Something-about-Justin-DiPego-e1j88pn',
    'episode',
    {
      show: 'somethingsomethingpodcast',
      episode: 'Something-Something-about-Justin-DiPego-e1j88pn',
    },
  ],
  [
    'https://creators.spotify.com/pod/profile/turpentine-productions/embed',
    'show',
    { show: 'turpentine-productions' },
  ],
  [
    'https://podcasters.spotify.com/pod/show/turpentine-productions/embed',
    'show',
    { route: 'show', show: 'turpentine-productions' },
  ],
  [
    'https://creators.spotify.com/pod/zzqword/axiomwellness/embed/episodes/Setting-Intentions-e11vvkq',
    'show',
    { route: 'zzqword', show: 'axiomwellness', episode: 'Setting-Intentions-e11vvkq' },
  ],
  ['https://anchor.fm/turpentine-productions/embed', 'show', { show: 'turpentine-productions' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://creators.spotify.com/pod/PROFILE/axiomwellness/embed/episodes/Setting-Intentions-e11vvkq',
    'episode',
    { show: 'axiomwellness', episode: 'Setting-Intentions-e11vvkq' },
  ],
  [
    'https://creators.spotify.com/pod/profile/axiomwellness/embed/',
    'show',
    { show: 'axiomwellness' },
  ],
  ['https://www.anchor.fm/axiomwellness/embed', 'show', { show: 'axiomwellness' }],
]

const refusedPlayerValues: Array<string> = [
  'https://anchor.fm/embed',
  'https://anchor.fm/myshow',
  'https://anchor.fm/myshow/embed/episodes',
  'https://anchor.fm/myshow/embed/clips/my-title-e123',
  'https://anchor.fm/myshow/episodes/my-title-e123/extra',
  'https://anchor.fm/turpentine-productions/embed/extra',
  'https://creators.spotify.com/pod/dashboard/embed',
  'https://creators.spotify.com/pod/zz/yy/axiomwellness/embed',
  'https://creators.spotify.com/x/pod/profile/axiomwellness/embed/episodes/Setting-Intentions-e11vvkq',
  'https://podcasters.spotify.com/pod/embed',
  'https://evil.test/myshow/embed/episodes/my-title-e123',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://podcasters.spotify.com/pod/show/angelo-irano/embed/episodes/Il-bias-dellancoraggio-e26o3s7/a-aa3s36i',
    'https://creators.spotify.com/pod/profile/angelo-irano/embed/episodes/Il-bias-dellancoraggio-e26o3s7',
  ],
  [
    'https://anchor.fm/myshow/embed/episodes/my-title-e123?secret=r7mnkgpleR',
    'https://creators.spotify.com/pod/profile/myshow/embed/episodes/my-title-e123',
  ],
  [
    'https://anchor.fm/somethingsomethingpodcast/episodes/Something-Something-about-Justin-DiPego-e1j88pn',
    'https://creators.spotify.com/pod/profile/somethingsomethingpodcast/embed/episodes/Something-Something-about-Justin-DiPego-e1j88pn',
  ],
  [
    'https://anchor.fm/My_Show/embed/episodes/Caf%C3%A9-Talk-e2o2fn4',
    'https://creators.spotify.com/pod/profile/My_Show/embed/episodes/Caf%C3%A9-Talk-e2o2fn4',
  ],
  [
    'https://anchor.fm/conexion-de-fe/embed#?secret=43SNhczkc1',
    'https://creators.spotify.com/pod/profile/conexion-de-fe/embed',
  ],
  [
    'https://creators.spotify.com/pod/show/conexion-de-fe/embed',
    'https://creators.spotify.com/pod/profile/conexion-de-fe/embed',
  ],
  [
    'https://creators.spotify.com/pod/zzqword/axiomwellness/embed/episodes/Setting-Intentions-e11vvkq/a-a7abcde',
    'https://creators.spotify.com/pod/profile/axiomwellness/embed',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://creators.spotify.com/pod/PROFILE/axiomwellness/embed/episodes/Setting-Intentions-e11vvkq',
    'https://creators.spotify.com/pod/profile/axiomwellness/embed/episodes/Setting-Intentions-e11vvkq',
  ],
  [
    'http://www.anchor.fm/axiomwellness/embed/',
    'https://creators.spotify.com/pod/profile/axiomwellness/embed',
  ],
]

describe('spotifyForCreators', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(spotifyForCreators, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(spotifyForCreators.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(spotifyForCreators, [value, expected], false)
  })

  it('should build the player of an episode', () => {
    const value = {
      show: 'axiomwellness',
      episode: 'Setting-Intentions-e11vvkq',
    }
    const expected =
      'https://creators.spotify.com/pod/profile/axiomwellness/embed/episodes/Setting-Intentions-e11vvkq'

    expect(spotifyForCreators.buildUrl('episode', value)).toBe(expected)
  })

  it('should build the player from the values of a show page', () => {
    const value = spotifyForCreatorsPlatform.pages.readUrl(
      'https://creators.spotify.com/pod/show/axiomwellness',
    )?.values
    const expected = 'https://creators.spotify.com/pod/profile/axiomwellness/embed'

    expect(spotifyForCreators.buildUrl('show', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(spotifyForCreators, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(spotifyForCreators, [value, expected], true)
    })
  })
})
