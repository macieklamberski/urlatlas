import { qiita as feeds } from '../tables/feeds/qiita.js'
import { hosts, qiita as pages } from '../tables/pages/qiita.js'
import { definePlatform } from '../utils/platforms.js'

export const qiita = definePlatform({
  hosts,
  feeds,
  pages,
})
