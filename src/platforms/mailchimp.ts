import { mailchimp as feeds } from '../feeds/mailchimp.js'
import { hosts, mailchimp as pages } from '../pages/mailchimp.js'
import { definePlatform } from '../utils/platforms.js'

export const mailchimp = definePlatform({
  hosts,
  feeds,
  pages,
})
