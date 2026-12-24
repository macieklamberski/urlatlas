import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'
import { imageHosts, isFlickrNsid } from '../pages/flickr.js'

// The sizes a stock buddyicon is served in.
const stockSizeRegex = /^[lmrs]$/

const checks = {
  nsid: isFlickrNsid,
  userId: isFlickrNsid,
  id: isFlickrNsid,
  number: digitsRegex,
  size: stockSizeRegex,
}

// A member without a buddyicon gets a stock `buddyicon.gif` or a numbered `bbuddyicon` image, the
// same files under `/pw/images/` and `/g/images/`. www.flickr.com redirects such a member to
// `/g/imagesbuddyicon.gif`, which answers 404 with an image body.
const icons = iconRows([
  {
    key: 'profile',
    main: '{scheme}://combo.staticflickr.com/pw/images/buddyicon.gif',
    aliases: [
      '{scheme}://combo.staticflickr.com/pw/images/buddyicon.jpg',
      '{scheme}://www.flickr.com/images/buddyicon.gif',
      '{scheme}://combo.staticflickr.com/pw/images/bbuddyicon{number}_{size}.png',
      '{scheme}://combo.staticflickr.com/pw/images/bbuddyicon{number}.png',
      '{scheme}://combo.staticflickr.com/pw/images/buddyicon{number}_{size}.png',
      '{scheme}://combo.staticflickr.com/pw/images/buddyicon{number}.png',
      '{scheme}://combo.staticflickr.com/g/images/buddyicon.gif',
      '{scheme}://combo.staticflickr.com/g/images/buddyicon.jpg',
      '{scheme}://combo.staticflickr.com/g/images/bbuddyicon{number}_{size}.png',
      '{scheme}://combo.staticflickr.com/g/images/bbuddyicon{number}.png',
      '{scheme}://combo.staticflickr.com/g/images/buddyicon{number}_{size}.png',
      '{scheme}://combo.staticflickr.com/g/images/buddyicon{number}.png',
      '{scheme}://combo.staticflickr.com/g/imagesbuddyicon.gif',
    ],
    isPlaceholder: true,
  },
  // A member's buddyicon is 300 by 300 under `_r`, and 150, 100, 60 and 48 wide under `_l`, `_m`,
  // `_s` and no suffix. An older path puts the farm number in front of the server, and any farm
  // number serves the same file.
  {
    key: 'profile',
    main: '{scheme}://live.staticflickr.com/{server}/buddyicons/{nsid}_r.jpg',
    aliases: [
      '{scheme}://{host}/{server}/buddyicons/{nsid}_r.jpg',
      '{scheme}://{host}/{server}/buddyicons/{nsid}_l.jpg',
      '{scheme}://{host}/{server}/buddyicons/{nsid}_m.jpg',
      '{scheme}://{host}/{server}/buddyicons/{nsid}_s.jpg',
      '{scheme}://{host}/{server}/buddyicons/{nsid}.jpg',
      '{scheme}://{host}/{farm}/{server}/buddyicons/{nsid}_r.jpg',
      '{scheme}://{host}/{farm}/{server}/buddyicons/{nsid}_l.jpg',
      '{scheme}://{host}/{farm}/{server}/buddyicons/{nsid}_m.jpg',
      '{scheme}://{host}/{farm}/{server}/buddyicons/{nsid}_s.jpg',
      '{scheme}://{host}/{farm}/{server}/buddyicons/{nsid}.jpg',
    ],
  },
  // www.flickr.com redirects the buddyicon of an NSID to the image. A member page may name a path
  // alias in place of the NSID, which answers 404 here.
  { key: 'profile', main: '{scheme}://www.flickr.com/buddyicons/{userId}.jpg', isBuildOnly: true },
  {
    key: 'photostream',
    main: '{scheme}://www.flickr.com/buddyicons/{userId}.jpg',
    isBuildOnly: true,
  },
  {
    key: 'favorites',
    main: '{scheme}://www.flickr.com/buddyicons/{userId}.jpg',
    isBuildOnly: true,
  },
  { key: 'albums', main: '{scheme}://www.flickr.com/buddyicons/{userId}.jpg', isBuildOnly: true },
  { key: 'userTag', main: '{scheme}://www.flickr.com/buddyicons/{userId}.jpg', isBuildOnly: true },
  {
    key: 'galleries',
    main: '{scheme}://www.flickr.com/buddyicons/{userId}.jpg',
    isBuildOnly: true,
  },
  { key: 'group', main: '{scheme}://www.flickr.com/buddyicons/{id}.jpg', isBuildOnly: true },
  { key: 'group-pool', main: '{scheme}://www.flickr.com/buddyicons/{id}.jpg', isBuildOnly: true },
  {
    key: 'group-discuss',
    main: '{scheme}://www.flickr.com/buddyicons/{id}.jpg',
    isBuildOnly: true,
  },
  // The owner's feeds show the owner's image.
  { key: 'faves', main: '{scheme}://www.flickr.com/buddyicons/{id}.jpg', isBuildOnly: true },
  { key: 'photos-tag', main: '{scheme}://www.flickr.com/buddyicons/{id}.jpg', isBuildOnly: true },
  { key: 'photos', main: '{scheme}://www.flickr.com/buddyicons/{id}.jpg', isBuildOnly: true },
  { key: 'contacts', main: '{scheme}://www.flickr.com/buddyicons/{id}.jpg', isBuildOnly: true },
  {
    key: 'group-photos-tag',
    main: '{scheme}://www.flickr.com/buddyicons/{id}.jpg',
    isBuildOnly: true,
  },
  { key: 'group-photos', main: '{scheme}://www.flickr.com/buddyicons/{id}.jpg', isBuildOnly: true },
  {
    key: 'photos-tag-geo',
    main: '{scheme}://www.flickr.com/buddyicons/{id}.jpg',
    isBuildOnly: true,
  },
  { key: 'photos-geo', main: '{scheme}://www.flickr.com/buddyicons/{id}.jpg', isBuildOnly: true },
  {
    key: 'group-tag-geo',
    main: '{scheme}://www.flickr.com/buddyicons/{id}.jpg',
    isBuildOnly: true,
  },
  { key: 'group-geo', main: '{scheme}://www.flickr.com/buddyicons/{id}.jpg', isBuildOnly: true },
])

export const flickr = defineIconUrls(icons, { hosts: imageHosts, checks })
