import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

const sizeRegex = /^(?:300|175|80|48)$/

// An account without a photo redirects to the node's person-300.jpg. The node ships the same image
// at 175, 80 and 48 pixels, and no other size.
const icons = iconRows([
  {
    key: 'profile',
    main: '{scheme}://{host}/images/person-{size}.jpg',
    isPlaceholder: true,
    checks: { size: sizeRegex },
  },
  // A feed's logo and the noscrape profile name the photo with its file ending, which the node
  // ignores: `clacke.jpeg`, `clacke.png` and `clacke` serve the same bytes.
  {
    key: 'profile',
    main: '{scheme}://{host}/photo/profile/{username}',
    aliases: ['{scheme}://{host}/photo/profile/{username}.{extension}'],
  },
  // The owner's feeds show the owner's image.
  { key: 'posts', main: '{scheme}://{host}/photo/profile/{username}', isBuildOnly: true },
  { key: 'comments', main: '{scheme}://{host}/photo/profile/{username}', isBuildOnly: true },
  { key: 'replies', main: '{scheme}://{host}/photo/profile/{username}', isBuildOnly: true },
  { key: 'activity', main: '{scheme}://{host}/photo/profile/{username}', isBuildOnly: true },
])

export const friendica = defineIconUrls(icons)
