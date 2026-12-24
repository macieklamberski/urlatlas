import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { educaplay } from './educaplay.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://www.educaplay.com/game/5225243-profissoes.html',
    'game',
    { id: '5225243', slug: 'profissoes' },
  ],
  [
    'https://es.educaplay.com/juego/22109018-elementos_que_usamos_en_la_playa.html',
    'game',
    {
      scheme: 'https',
      host: 'es.educaplay.com',
      id: '22109018',
      slug: 'elementos_que_usamos_en_la_playa',
    },
  ],
  [
    'https://fr.educaplay.com/jeu/2281504-quel_delice.html',
    'game',
    { scheme: 'https', host: 'fr.educaplay.com', id: '2281504', slug: 'quel_delice' },
  ],
  [
    'https://www.educaplay.com/game/22109018-elementos-que-usamos.html',
    'game',
    { id: '22109018', slug: 'elementos-que-usamos' },
  ],
  [
    'https://www.educaplay.com/learning-resources/5225243-profissoes.html',
    'game',
    { scheme: 'https', host: 'www.educaplay.com', id: '5225243', slug: 'profissoes' },
  ],
  [
    'https://es.educaplay.com/recursos-educativos/5225243-profissoes.html',
    'game',
    { scheme: 'https', host: 'es.educaplay.com', id: '5225243', slug: 'profissoes' },
  ],
  [
    'https://fr.educaplay.com/ressources-pedagogiques/2281504-quel_delice.html',
    'game',
    { scheme: 'https', host: 'fr.educaplay.com', id: '2281504', slug: 'quel_delice' },
  ],
  [
    'https://es.educaplay.com/es/recursoseducativos/4582251/html5/el_universo.htm',
    'game',
    {
      scheme: 'https',
      host: 'es.educaplay.com',
      lang: 'es',
      resources: 'recursoseducativos',
      id: '4582251',
      slug: 'el_universo',
    },
  ],
  [
    'http://fr.educaplay.com/fr/activiteeducatives/1695454/html5/____c_est_no_l_.htm',
    'game',
    {
      scheme: 'http',
      host: 'fr.educaplay.com',
      lang: 'fr',
      resources: 'activiteeducatives',
      id: '1695454',
      slug: '____c_est_no_l_',
    },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://es.educaplay.com/JUEGO/5225243-profissoes.html',
    'game',
    { scheme: 'https', host: 'es.educaplay.com', id: '5225243', slug: 'profissoes' },
  ],
  [
    'https://es.educaplay.com/es/recursoseducativos/4297362/HTML5/lessico.HTM',
    'game',
    {
      scheme: 'https',
      host: 'es.educaplay.com',
      lang: 'es',
      resources: 'recursoseducativos',
      id: '4297362',
      slug: 'lessico',
    },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.educaplay.com/game/5225243.html',
  'https://www.educaplay.com/game/abc-profissoes.html',
  'https://www.educaplay.com/game/5225243-profissoes.html/extra',
  'https://www.educaplay.com/x/game/5225243-profissoes.html',
  'https://es.educaplay.com/coleccionx/5225243-profissoes.html',
  'https://es.educaplay.com/es/recursoseducativos/4582251/el_universo.htm',
  'https://es.educaplay.com/es/recursoseducativos/4582251/html5/el_universo.htm/extra',
  'http://www.educaplay.com/es/actividades/799985/actividad_v1_01.swf',
  'https://evil.test/game/5225243-profissoes.html',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.educaplay.com/game/5225243-profissoes.html?utm_source=blog',
    'https://www.educaplay.com/game/5225243-profissoes.html',
  ],
  [
    'https://educaplay.com/game/5225243-profissoes.html',
    'https://www.educaplay.com/game/5225243-profissoes.html',
  ],
  [
    'https://es.educaplay.com/juego/22109018-elementos_que_usamos_en_la_playa.html',
    'https://www.educaplay.com/game/22109018-elementos_que_usamos_en_la_playa.html',
  ],
  [
    'https://fr.educaplay.com/jeu/2281504-quel_delice.html',
    'https://www.educaplay.com/game/2281504-quel_delice.html',
  ],
  [
    'https://www.educaplay.com/learning-resources/5225243-profissoes.html',
    'https://www.educaplay.com/game/5225243-profissoes.html',
  ],
  [
    'https://es.educaplay.com/es/recursoseducativos/4582251/html5/el_universo.htm',
    'https://www.educaplay.com/game/4582251-el_universo.html',
  ],
  [
    'http://fr.educaplay.com/fr/activiteeducatives/1695454/html5/____c_est_no_l_.htm',
    'https://www.educaplay.com/game/1695454-____c_est_no_l_.html',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://es.educaplay.com/JUEGO/5225243-profissoes.html',
    'https://www.educaplay.com/game/5225243-profissoes.html',
  ],
  [
    'https://es.educaplay.com/es/recursoseducativos/4297362/HTML5/lessico.HTM',
    'https://www.educaplay.com/game/4297362-lessico.html',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.educaplay.com/game/5225243-profissoes.html',
    'https://www.educaplay.com/learning-resources/5225243-profissoes.html',
  ],
]

describe('educaplay', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(educaplay, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(educaplay.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(educaplay, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(educaplay.getPageUrl(value)).toBe(expected)
  })

  it.todo('should write the retired Flash activity as the game its id names', () => {
    // `www.educaplay.com/es/actividades/799985/actividad_v1_01.swf` names the game by id with no
    // slug, and `/game/799985.html` answers 404 while `/game/799985-a.html` answers 301 to the
    // game's own slug. Expected: a main URL that plays, once a row may write a slug it does not
    // read.
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(educaplay, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(educaplay, [value, expected], true)
    })
  })
})
