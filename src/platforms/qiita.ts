import { qiita as feeds } from '../feeds/qiita.js'
import { hosts, qiita as pages } from '../pages/qiita.js'
import { definePlatform } from '../utils/platforms.js'

export const qiita = definePlatform({
  hosts,
  feeds,
  pages,
})
