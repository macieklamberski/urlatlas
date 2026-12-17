import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// A user without an avatar gets one of the numbered generic pictures.
const icons = iconRows([
  {
    key: 'user',
    main: 'https://assets.habr.com{/release*}/img/avatars/{number}.png',
    isPlaceholder: true,
  },
])

export const habr = defineIconUrls(icons)
