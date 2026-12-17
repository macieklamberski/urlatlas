import { xenforo as feeds } from '../feeds/xenforo.js'
import { xenforo as pages } from '../pages/xenforo.js'
import { definePlatform } from '../utils/platforms.js'

export const xenforo = definePlatform({
  feeds,
  pages,
})
