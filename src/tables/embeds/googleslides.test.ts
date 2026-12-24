import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { googleslides } from './googleslides.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://docs.google.com/presentation/d/e/2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw/embed?start=true&loop=true&delayms=3000',
    'deck',
    { publishedId: '2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw' },
  ],
  [
    'https://docs.google.com/presentation/d/e/2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw/embed?slide=id.p5',
    'deck',
    {
      publishedId: '2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw',
      slide: 'id.p5',
    },
  ],
  [
    'https://docs.google.com/presentation/d/e/2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw/embed#slide=id.p5',
    'deck',
    {
      publishedId: '2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw',
      startSlide: 'id.p5',
    },
  ],
  [
    'https://docs.google.com/presentation/d/e/2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw/pubembed?start=false&loop=false&delayms=3000',
    'deck',
    { publishedId: '2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw' },
  ],
  [
    'https://docs.google.com/presentation/d/e/2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw/pub?start=false',
    'deck',
    { publishedId: '2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw' },
  ],
  [
    'https://docs.google.com/a/redhat.com/presentation/d/e/2PACX-1vQEcK-_l5PvQtIMVBRj1_2TU3M52F44esHEVSVfDvYVcvfsDFk9JsY6mvGgPgPp5nfCDw2RwMg8s231/embed?start=false&loop=false&delayms=3000',
    'deck',
    {
      workspace: 'redhat.com',
      publishedId:
        '2PACX-1vQEcK-_l5PvQtIMVBRj1_2TU3M52F44esHEVSVfDvYVcvfsDFk9JsY6mvGgPgPp5nfCDw2RwMg8s231',
    },
  ],
  [
    'https://docs.google.com/presentation/d/1OZRGyfKsSRX84MBi3LYPUkLkArsvevJV52Hm6zTd-9s/embed?start=false&loop=false&delayms=3000',
    'deck',
    { id: '1OZRGyfKsSRX84MBi3LYPUkLkArsvevJV52Hm6zTd-9s' },
  ],
  [
    'https://docs.google.com/presentation/d/1GouoBUQy3gu2gK8RHe3mOJNf6VsuEVyahHSDDGyUQXM/edit?usp=sharing',
    'deck',
    { id: '1GouoBUQy3gu2gK8RHe3mOJNf6VsuEVyahHSDDGyUQXM' },
  ],
  [
    'https://docs.google.com/presentation/d/1Hon1kkhjBilU1QXrpoC5TRK7vTqoGbYxvI1vFfuLtLM/edit#slide=id.g117889fc3d_0_0&pid=explorer&a=v&chrome=false&embedded=true',
    'deck',
    {
      id: '1Hon1kkhjBilU1QXrpoC5TRK7vTqoGbYxvI1vFfuLtLM',
      startSlide: 'id.g117889fc3d_0_0',
      flags: 'pid=explorer&a=v&chrome=false&embedded=true',
    },
  ],
  [
    'https://docs.google.com/presentation/d/1k5NXExE8IvVgEIAwhxzwNw93Kt6f8Yqp1K7TuSigXiE/preview',
    'deck',
    { id: '1k5NXExE8IvVgEIAwhxzwNw93Kt6f8Yqp1K7TuSigXiE' },
  ],
  [
    'https://docs.google.com/presentation/d/1k5NXExE8IvVgEIAwhxzwNw93Kt6f8Yqp1K7TuSigXiE',
    'deck',
    { id: '1k5NXExE8IvVgEIAwhxzwNw93Kt6f8Yqp1K7TuSigXiE' },
  ],
  [
    'https://docs.google.com/a/cgwerks.net/presentation/d/1elLlCMSHhJP-PbDoML8ytuWr0smzhBiXEfHIOBqnaHk/preview',
    'deck',
    { workspace: 'cgwerks.net', id: '1elLlCMSHhJP-PbDoML8ytuWr0smzhBiXEfHIOBqnaHk' },
  ],
  [
    'https://docs.google.com/presentation/u/0/d/1GouoBUQy3gu2gK8RHe3mOJNf6VsuEVyahHSDDGyUQXM/embed',
    'deck',
    { account: '0', id: '1GouoBUQy3gu2gK8RHe3mOJNf6VsuEVyahHSDDGyUQXM' },
  ],
  [
    'https://docs.google.com/presentation/embed?id=1iIAxMLjeBLU436Mgy2owelpY9m8ZhwUd3u_2iVB27Kk&start=false&loop=false&delayms=3000',
    'deck',
    { id: '1iIAxMLjeBLU436Mgy2owelpY9m8ZhwUd3u_2iVB27Kk' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://docs.google.com/presentation/d/1k5NXExE8IvVgEIAwhxzwNw93Kt6f8Yqp1K7TuSigXiE/export/pdf',
  'https://docs.google.com/presentation/d/e/2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw/export',
  'https://docs.google.com/presentation/d/e/2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw/EMBED',
  'https://docs.google.com/presentation/d/e/2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw/embed/',
  'https://docs.google.com/presentation/x/e/2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw/embed',
  'https://docs.google.com/x/redhat.com/presentation/d/e/2PACX-1vQEcK-_l5PvQtIMVBRj1_2TU3M52F44esHEVSVfDvYVcvfsDFk9JsY6mvGgPgPp5nfCDw2RwMg8s231/embed',
  'https://docs.google.com/presentation/u/x/d/1GouoBUQy3gu2gK8RHe3mOJNf6VsuEVyahHSDDGyUQXM/embed',
  'https://docs.google.com/forms/d/e/1FAIpQLSfQq3/viewform?embedded=true',
  'https://docs.google.com/document/d/e/2PACX-1vT/pub?embedded=true',
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vT/pubhtml',
  'https://docs.google.com/viewer?url=https%3A%2F%2Fexample.com%2Fa.pdf&embedded=true',
  'https://evil.test/presentation/d/e/2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw/embed',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://docs.google.com/presentation/d/e/2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw/embed?start=true&loop=true&delayms=3000',
    'https://docs.google.com/presentation/d/e/2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw/embed',
  ],
  [
    'https://docs.google.com/presentation/d/e/2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw/pub?start=false',
    'https://docs.google.com/presentation/d/e/2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw/embed',
  ],
  [
    'https://docs.google.com/presentation/d/e/2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw/embed#slide=id.p5',
    'https://docs.google.com/presentation/d/e/2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw/embed#slide=id.p5',
  ],
  [
    'https://docs.google.com/presentation/d/1Hon1kkhjBilU1QXrpoC5TRK7vTqoGbYxvI1vFfuLtLM/edit#slide=id.g117889fc3d_0_0&pid=explorer&a=v&chrome=false&embedded=true',
    'https://docs.google.com/presentation/d/1Hon1kkhjBilU1QXrpoC5TRK7vTqoGbYxvI1vFfuLtLM/embed#slide=id.g117889fc3d_0_0',
  ],
  [
    'https://docs.google.com/presentation/d/1GouoBUQy3gu2gK8RHe3mOJNf6VsuEVyahHSDDGyUQXM/edit?usp=sharing',
    'https://docs.google.com/presentation/d/1GouoBUQy3gu2gK8RHe3mOJNf6VsuEVyahHSDDGyUQXM/embed',
  ],
  [
    'https://docs.google.com/a/cgwerks.net/presentation/d/1elLlCMSHhJP-PbDoML8ytuWr0smzhBiXEfHIOBqnaHk/preview',
    'https://docs.google.com/presentation/d/1elLlCMSHhJP-PbDoML8ytuWr0smzhBiXEfHIOBqnaHk/embed',
  ],
  [
    'https://docs.google.com/presentation/u/0/d/1GouoBUQy3gu2gK8RHe3mOJNf6VsuEVyahHSDDGyUQXM/edit#slide=id.p',
    'https://docs.google.com/presentation/d/1GouoBUQy3gu2gK8RHe3mOJNf6VsuEVyahHSDDGyUQXM/embed#slide=id.p',
  ],
  [
    'https://docs.google.com/presentation/embed?id=1iIAxMLjeBLU436Mgy2owelpY9m8ZhwUd3u_2iVB27Kk&start=false&loop=false&delayms=3000',
    'https://docs.google.com/presentation/d/1iIAxMLjeBLU436Mgy2owelpY9m8ZhwUd3u_2iVB27Kk/embed',
  ],
  [
    'https://docs.google.com/presentation/embed?id=1iIAxMLjeBLU436Mgy2owelpY9m8ZhwUd3u_2iVB27Kk&slide=id.p5',
    'https://docs.google.com/presentation/d/1iIAxMLjeBLU436Mgy2owelpY9m8ZhwUd3u_2iVB27Kk/embed?slide=id.p5',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://docs.google.com/presentation/d/e/2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw/embed#slide=id.p5',
    'https://docs.google.com/presentation/d/e/2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw/pub',
  ],
  [
    'https://docs.google.com/presentation/d/e/2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw/embed',
    'https://docs.google.com/presentation/d/e/2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw/pub',
  ],
  [
    'https://docs.google.com/presentation/d/1Hon1kkhjBilU1QXrpoC5TRK7vTqoGbYxvI1vFfuLtLM/embed#slide=id.g117889fc3d_0_0',
    'https://docs.google.com/presentation/d/1Hon1kkhjBilU1QXrpoC5TRK7vTqoGbYxvI1vFfuLtLM/pub',
  ],
  [
    'https://docs.google.com/presentation/d/1elLlCMSHhJP-PbDoML8ytuWr0smzhBiXEfHIOBqnaHk/embed',
    'https://docs.google.com/presentation/d/1elLlCMSHhJP-PbDoML8ytuWr0smzhBiXEfHIOBqnaHk/pub',
  ],
]

describe('googleslides', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(googleslides, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(googleslides.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(googleslides, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(googleslides.getPageUrl(value)).toBe(expected)
  })
})
