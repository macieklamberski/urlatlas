import { question2answer as feeds } from '../tables/feeds/question2answer.js'
import { question2answer as pages } from '../tables/pages/question2answer.js'
import { definePlatform } from '../utils/platforms.js'

export const question2answer = definePlatform({
  feeds,
  pages,
})
