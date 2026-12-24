import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { umap } from './umap.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://umap.openstreetmap.fr/fr/map/maison-des-associations_203723',
    'map',
    {
      host: 'umap.openstreetmap.fr',
      lang: 'fr',
      slug: 'maison-des-associations',
      id: '203723',
    },
  ],
  [
    'https://umap.openstreetmap.fr/fr/map/maison-des-associations_203723#16/49.1799/-0.3700',
    'map',
    {
      host: 'umap.openstreetmap.fr',
      lang: 'fr',
      slug: 'maison-des-associations',
      id: '203723',
      view: '16/49.1799/-0.3700',
    },
  ],
  [
    'https://framacarte.org/fr/map/les-hautes-chaumes_13219?scaleControl=false&miniMap=false',
    'map',
    {
      host: 'framacarte.org',
      lang: 'fr',
      slug: 'les-hautes-chaumes',
      id: '13219',
    },
  ],
  [
    'https://umap.openstreetmap.de/de/map/interaktive-karte-von-zinnowitz-historische-bauwer_145587',
    'map',
    {
      host: 'umap.openstreetmap.de',
      lang: 'de',
      slug: 'interaktive-karte-von-zinnowitz-historische-bauwer',
      id: '145587',
    },
  ],
  [
    'https://umap.openstreetmap.fr/fr/map/sceaux-parcours-pedagogique-srav-savoir-rouler-a-v_760715?datalayers=08eb5610-a785-4b17-b4d5-c31baa8a2a38,1f323303-bd3c-4e91-8ab7-0a9bdd0fee82&feature=depart',
    'map',
    {
      host: 'umap.openstreetmap.fr',
      lang: 'fr',
      slug: 'sceaux-parcours-pedagogique-srav-savoir-rouler-a-v',
      id: '760715',
      datalayers: '08eb5610-a785-4b17-b4d5-c31baa8a2a38,1f323303-bd3c-4e91-8ab7-0a9bdd0fee82',
      feature: 'depart',
    },
  ],
  [
    'https://umap.openstreetmap.fr/pt-br/map/Anything_760715',
    'map',
    {
      host: 'umap.openstreetmap.fr',
      lang: 'pt-br',
      slug: 'Anything',
      id: '760715',
    },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://example.org/fr/map/maison_mairie',
  'https://example.org/m/map/maison_203723',
  'https://example.org/blog/map/maison_203723',
  'https://example.org/x/fr/map/maison_203723',
  'https://umap.openstreetmap.fr/fr/map/maison_203723/extra',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://umap.openstreetmap.fr/en/map/demo-map_1?scaleControl=true&miniMap=false&scrollWheelZoom=true&onLoadPanel=none&captionBar=false#14/-37.7989/145.0003',
    'https://umap.openstreetmap.fr/en/map/demo-map_1#14/-37.7989/145.0003',
  ],
  [
    'https://umap.openstreetmap.fr/fr/map/sceaux-parcours-pedagogique-srav-savoir-rouler-a-v_760715?scaleControl=false&datalayers=08eb5610-a785-4b17-b4d5-c31baa8a2a38,1f323303-bd3c-4e91-8ab7-0a9bdd0fee82&feature=depart&utm_source=feed',
    'https://umap.openstreetmap.fr/fr/map/sceaux-parcours-pedagogique-srav-savoir-rouler-a-v_760715?datalayers=08eb5610-a785-4b17-b4d5-c31baa8a2a38,1f323303-bd3c-4e91-8ab7-0a9bdd0fee82&feature=depart',
  ],
  [
    'https://framacarte.org/fr/map/les-hautes-chaumes_13219?scaleControl=false&miniMap=false',
    'https://framacarte.org/fr/map/les-hautes-chaumes_13219',
  ],
  [
    'http://umap.openstreetmap.fr/fr/map/maison-des-associations_203723',
    'https://umap.openstreetmap.fr/fr/map/maison-des-associations_203723',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://umap.openstreetmap.fr/fr/map/maison-des-associations_203723?feature=x#16/49.1799/-0.3700',
    'https://umap.openstreetmap.fr/fr/map/maison-des-associations_203723',
  ],
]

describe('umap', () => {
  const options = { isAnyHost: true }

  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(umap, [value, key, params], false, options)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(umap.readUrl(value, options)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should build %s as its embed', (value, expected) => {
    const read = umap.readUrl(value, options)

    expect(read && umap.buildUrl(read.key, read.values)).toBe(expected)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(umap.getPageUrl(value, options)).toBe(expected)
  })

  it('should not read a map off any host', () => {
    const value = 'https://umap.openstreetmap.fr/fr/map/maison-des-associations_203723'

    expect(umap.readUrl(value)).toBeUndefined()
  })
})
