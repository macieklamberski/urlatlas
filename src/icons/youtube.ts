import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// A channel avatar names its size after `=s`.
const icons = iconRows([
  {
    key: 'channel',
    main: 'https://yt3.googleusercontent.com/{+image}=s900-{options}',
    aliases: ['https://yt3.googleusercontent.com/{+image}=s{size}-{options}'],
    checks: { size: digitsRegex },
  },
  {
    key: 'channel',
    main: 'https://yt3.ggpht.com/{+image}=s900-{options}',
    aliases: ['https://yt3.ggpht.com/{+image}=s{size}-{options}'],
    checks: { size: digitsRegex },
  },
])

export const youtube = defineIconUrls(icons)
