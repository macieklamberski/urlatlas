import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { helloasso } from './helloasso.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://www.helloasso.com/associations/aceso/adhesions/formulaire/widget',
    'form',
    { org: 'aceso', kind: 'adhesions', slug: 'formulaire' },
  ],
  [
    'https://www.helloasso.com/associations/aceso/adhesions/formulaire/widget-bouton',
    'form',
    { org: 'aceso', kind: 'adhesions', slug: 'formulaire', variant: 'bouton' },
  ],
  [
    'https://www.helloasso.com/associations/reliances/adhesions/formulaire-adhesion-2023/widget-vignette-horizontale',
    'form',
    {
      org: 'reliances',
      kind: 'adhesions',
      slug: 'formulaire-adhesion-2023',
      variant: 'vignette-horizontale',
    },
  ],
  [
    'https://www.helloasso.com/associations/aceso/adhesions/formulaire',
    'form',
    { org: 'aceso', kind: 'adhesions', slug: 'formulaire' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.helloasso.com/associations/aceso/adhesions/formulaire/widget/x',
  'https://www.helloasso.com/blog/aceso/adhesions/formulaire/widget',
  'https://www.helloasso.com/associations/aceso',
  'https://evil.test/associations/aceso/adhesions/formulaire/widget',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.helloasso.com/associations/aceso/adhesions/formulaire/widget-bouton?utm_source=newsletter',
    'https://www.helloasso.com/associations/aceso/adhesions/formulaire/widget',
  ],
  [
    'https://www.helloasso.com/associations/aceso/adhesions/formulaire',
    'https://www.helloasso.com/associations/aceso/adhesions/formulaire/widget',
  ],
]

describe('helloasso', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(helloasso, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(helloasso.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(helloasso, [value, expected], false)
  })
})
