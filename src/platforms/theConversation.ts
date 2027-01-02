import { theConversation as feeds } from '../tables/feeds/theConversation.js'
import { theConversation as pages } from '../tables/pages/theConversation.js'
import { definePlatform } from '../utils/platforms.js'

export const theConversation = definePlatform({
  feeds,
  pages,
})
