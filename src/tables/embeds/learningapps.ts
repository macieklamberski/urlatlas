import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { alphanumericRegex, digitsRegex } from '../../utils/urls.js'

// An exercise is named by its number or its public key, both letters and digits.
const checks = { id: alphanumericRegex }

// The player is `/watch`, and `/show` serves the same player. Each route reads the exercise from
// `app`, `v` or `id`, and `app` takes the number and the public key alike. The player `/view{id}`
// and the page `/display?v={id}` name the same exercise. `www` answers 302 to the home page, and
// the route words answer in lowercase only. The exercise's page `/{number}` names it by its number
// alone, so the row for a number reads first and carries the page.
const embeds = embedRows([
  {
    key: 'exercise',
    main: 'https://learningapps.org/watch?app={id}',
    aliases: [
      'https://learningapps.org/watch?v={id}',
      'https://learningapps.org/watch?id={id}',
      'https://learningapps.org/show?app={id}',
      'https://learningapps.org/show?v={id}',
      'https://learningapps.org/show?id={id}',
      'https://learningapps.org/display?v={id}',
      'https://learningapps.org/view{id}',
      'https://learningapps.org/{id}',
    ],
    checks: { id: digitsRegex },
    page: { main: 'https://learningapps.org/{id}' },
  },
  {
    key: 'exercise',
    main: 'https://learningapps.org/watch?app={id}',
    aliases: [
      'https://learningapps.org/watch?v={id}',
      'https://learningapps.org/watch?id={id}',
      'https://learningapps.org/show?app={id}',
      'https://learningapps.org/show?v={id}',
      'https://learningapps.org/show?id={id}',
      'https://learningapps.org/display?v={id}',
      'https://learningapps.org/view{id}',
    ],
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const learningapps = defineEmbedUrls(embeds, embedOptions)
