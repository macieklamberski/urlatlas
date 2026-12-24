import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// `default=404` answers 404 for an address with no Gravatar, where the default is a generic image.
// An avatar rated above G shows only when the URL names its rating.
const icons = iconRows([
  {
    key: 'user',
    main: '{scheme}://secure.gravatar.com/avatar/{hash}?size=500&default=404{&rating}',
    aliases: [
      '{scheme}://secure.gravatar.com/avatar/{hash}{?s,size,d,default,rating}',
      '{scheme}://gravatar.com/avatar/{hash}{?s,size,d,default,rating}',
      '{scheme}://0.gravatar.com/avatar/{hash}{?s,size,d,default,rating}',
      '{scheme}://1.gravatar.com/avatar/{hash}{?s,size,d,default,rating}',
      '{scheme}://2.gravatar.com/avatar/{hash}{?s,size,d,default,rating}',
    ],
  },
])

export const gravatar = defineIconUrls(icons)
