import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { googledrive } from './googledrive.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://drive.google.com/file/d/1y5iOrW7Epj-cNdscnRAVDzUCKaMjjo6r/preview',
    'file',
    { id: '1y5iOrW7Epj-cNdscnRAVDzUCKaMjjo6r' },
  ],
  [
    'https://drive.google.com/file/d/0Bzq4uXIf8dNTVS1wQl9sME5FcFE/preview?resourcekey=0-aeSGEHR1GEcB98yGmsP_XA',
    'file',
    { id: '0Bzq4uXIf8dNTVS1wQl9sME5FcFE', resourcekey: '0-aeSGEHR1GEcB98yGmsP_XA' },
  ],
  [
    'https://drive.google.com/file/d/1sefYqtj-3TfSZEq2qvoiPY16_F0jAk6G/view?usp=sharing',
    'file',
    { scheme: 'https', host: 'drive.google.com', id: '1sefYqtj-3TfSZEq2qvoiPY16_F0jAk6G' },
  ],
  [
    'https://drive.google.com/file/d/1lO0JGojMJBGqybJs7rM4vufF2K9_D2aS/view/',
    'file',
    { scheme: 'https', host: 'drive.google.com', id: '1lO0JGojMJBGqybJs7rM4vufF2K9_D2aS' },
  ],
  [
    'https://drive.google.com/file/d/1y5iOrW7Epj-cNdscnRAVDzUCKaMjjo6r',
    'file',
    { scheme: 'https', host: 'drive.google.com', id: '1y5iOrW7Epj-cNdscnRAVDzUCKaMjjo6r' },
  ],
  [
    'https://docs.google.com/file/d/0ByrtauTmPYKtR3dPN0lxY2hwdFE/preview',
    'file',
    { scheme: 'https', host: 'docs.google.com', id: '0ByrtauTmPYKtR3dPN0lxY2hwdFE' },
  ],
  [
    'https://drive.google.com/a/example.com/file/d/0B9tSCABkwqlyRzNlZGNaZ0hIYU0/preview',
    'file',
    {
      scheme: 'https',
      host: 'drive.google.com',
      workspace: 'example.com',
      id: '0B9tSCABkwqlyRzNlZGNaZ0hIYU0',
    },
  ],
  [
    'https://docs.google.com/a/example.com/file/d/0B-8Pql3xY9VERE1yaTRxaXAwcXc/preview',
    'file',
    {
      scheme: 'https',
      host: 'docs.google.com',
      workspace: 'example.com',
      id: '0B-8Pql3xY9VERE1yaTRxaXAwcXc',
    },
  ],
  [
    'https://drive.google.com/file/u/0/d/1y5iOrW7Epj-cNdscnRAVDzUCKaMjjo6r/preview',
    'file',
    {
      scheme: 'https',
      host: 'drive.google.com',
      account: '0',
      id: '1y5iOrW7Epj-cNdscnRAVDzUCKaMjjo6r',
    },
  ],
  [
    'https://drive.google.com/open?id=1-Y-8cPyGXZKDSo4wl4HgZ6-t2c1pH10_',
    'file',
    { scheme: 'https', host: 'drive.google.com', id: '1-Y-8cPyGXZKDSo4wl4HgZ6-t2c1pH10_' },
  ],
  [
    'https://drive.google.com/file/d/0B_sgF3n4MJzKMDdFVGFqWVIycEE/preview?resourceKey=0-qXVUH0KR3VvR5Zq-OEQWjw',
    'file',
    {
      scheme: 'https',
      host: 'drive.google.com',
      id: '0B_sgF3n4MJzKMDdFVGFqWVIycEE',
      resourcekey: '0-qXVUH0KR3VvR5Zq-OEQWjw',
    },
  ],
  [
    'https://docs.google.com/viewer?srcid=0B-faMs6O3fVrMTViZDA3ZTAtOGE5NC00YzRiLTk5MTktZDQxZTdiOTQ5NWQy&pid=explorer&efh=false&a=v&chrome=false&embedded=true',
    'file',
    {
      scheme: 'https',
      host: 'docs.google.com',
      id: '0B-faMs6O3fVrMTViZDA3ZTAtOGE5NC00YzRiLTk5MTktZDQxZTdiOTQ5NWQy',
    },
  ],
  [
    'https://docs.google.com/a/example.com/viewer?a=v&pid=explorer&chrome=false&embedded=true&srcid=0B-faMs6O3fVrMTViZDA3ZTAtOGE5NC00YzRiLTk5MTktZDQxZTdiOTQ5NWQy&hl=en',
    'file',
    {
      scheme: 'https',
      host: 'docs.google.com',
      workspace: 'example.com',
      id: '0B-faMs6O3fVrMTViZDA3ZTAtOGE5NC00YzRiLTk5MTktZDQxZTdiOTQ5NWQy',
    },
  ],
  [
    'https://drive.google.com/embeddedfolderview?id=1inhF0kfQE_Q4XytgjWg59zq6CXr4lHpS',
    'folder',
    { id: '1inhF0kfQE_Q4XytgjWg59zq6CXr4lHpS' },
  ],
  [
    'https://drive.google.com/embeddedfolderview?id=1ueGbF6A5QtIqeuEZXvAJZe2UQt0O_eAH&resourcekey=0-aeSGEHR1GEcB98yGmsP_XA',
    'folder',
    { id: '1ueGbF6A5QtIqeuEZXvAJZe2UQt0O_eAH', resourcekey: '0-aeSGEHR1GEcB98yGmsP_XA' },
  ],
  [
    'https://docs.google.com/embeddedfolderview?id=1inhF0kfQE_Q4XytgjWg59zq6CXr4lHpS',
    'folder',
    { scheme: 'https', host: 'docs.google.com', id: '1inhF0kfQE_Q4XytgjWg59zq6CXr4lHpS' },
  ],
  [
    'https://drive.google.com/drive/folders/1ueGbF6A5QtIqeuEZXvAJZe2UQt0O_eAH?usp=sharing',
    'folder',
    { scheme: 'https', id: '1ueGbF6A5QtIqeuEZXvAJZe2UQt0O_eAH' },
  ],
  [
    'https://drive.google.com/drive/u/0/folders/1inhF0kfQE_Q4XytgjWg59zq6CXr4lHpS',
    'folder',
    { scheme: 'https', account: '0', id: '1inhF0kfQE_Q4XytgjWg59zq6CXr4lHpS' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://drive.google.com/FILE/D/1y5iOrW7Epj-cNdscnRAVDzUCKaMjjo6r/PREVIEW',
  'https://drive.google.com/file/u/x/d/1y5iOrW7Epj-cNdscnRAVDzUCKaMjjo6r/preview',
  'https://drive.google.com/x/example.com/file/d/0B9tSCABkwqlyRzNlZGNaZ0hIYU0/preview',
  'https://drive.google.com/EMBEDDEDFOLDERVIEW?id=1inhF0kfQE_Q4XytgjWg59zq6CXr4lHpS',
  'https://drive.google.com/embeddedfolderview?usp=sharing',
  'https://drive.google.com/drive/shared/1ueGbF6A5QtIqeuEZXvAJZe2UQt0O_eAH',
  'https://drive.google.com/drive/folders/1ueGbF6A5QtIqeuEZXvAJZe2UQt0O_eAH/x',
  'https://drive.google.com/open/view?id=1-Y-8cPyGXZKDSo4wl4HgZ6-t2c1pH10_',
  'https://docs.google.com/viewer?url=https://example.com/report.pdf&embedded=true',
  'https://docs.google.com/a/example.com/viewer?a=v&pid=sites&srcid=a2llbmdpYW5ndGVjLmVkdS52bnxmb3J3ZWJ8Z3g6M2E0ZTNlOTJkOWFlZTRjYg&embedded=true',
  'https://docs.google.com/document/d/1UVR7LiwlrKoff6cJI32-H6zWrwyu4-4R/edit',
  'https://sites.google.com/file/d/1bCH3PkxgHe32KzhMFq9SDhsDHgkuZk6Q/preview',
  'https://evil.test/file/d/1bCH3PkxgHe32KzhMFq9SDhsDHgkuZk6Q/preview',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://docs.google.com/viewer?srcid=0B-faMs6O3fVrMTViZDA3ZTAtOGE5NC00YzRiLTk5MTktZDQxZTdiOTQ5NWQy&pid=explorer&efh=false&a=v&chrome=false&embedded=true',
    'https://drive.google.com/file/d/0B-faMs6O3fVrMTViZDA3ZTAtOGE5NC00YzRiLTk5MTktZDQxZTdiOTQ5NWQy/preview',
  ],
  [
    'https://docs.google.com/a/example.com/viewer?a=v&pid=explorer&chrome=false&embedded=true&srcid=0B-faMs6O3fVrMTViZDA3ZTAtOGE5NC00YzRiLTk5MTktZDQxZTdiOTQ5NWQy&hl=en',
    'https://drive.google.com/file/d/0B-faMs6O3fVrMTViZDA3ZTAtOGE5NC00YzRiLTk5MTktZDQxZTdiOTQ5NWQy/preview',
  ],
  [
    'https://drive.google.com/file/d/0B_sgF3n4MJzKMDdFVGFqWVIycEE/preview?resourceKey=0-qXVUH0KR3VvR5Zq-OEQWjw',
    'https://drive.google.com/file/d/0B_sgF3n4MJzKMDdFVGFqWVIycEE/preview?resourcekey=0-qXVUH0KR3VvR5Zq-OEQWjw',
  ],
  [
    'https://drive.google.com/file/d/1sefYqtj-3TfSZEq2qvoiPY16_F0jAk6G/view?usp=sharing',
    'https://drive.google.com/file/d/1sefYqtj-3TfSZEq2qvoiPY16_F0jAk6G/preview',
  ],
  [
    'https://drive.google.com/file/d/0Bzq4uXIf8dNTVS1wQl9sME5FcFE/view?resourcekey=0-aeSGEHR1GEcB98yGmsP_XA',
    'https://drive.google.com/file/d/0Bzq4uXIf8dNTVS1wQl9sME5FcFE/preview?resourcekey=0-aeSGEHR1GEcB98yGmsP_XA',
  ],
  [
    'https://docs.google.com/file/d/0ByrtauTmPYKtR3dPN0lxY2hwdFE/preview',
    'https://drive.google.com/file/d/0ByrtauTmPYKtR3dPN0lxY2hwdFE/preview',
  ],
  [
    'https://docs.google.com/a/example.com/file/d/0B-8Pql3xY9VERE1yaTRxaXAwcXc/preview',
    'https://drive.google.com/file/d/0B-8Pql3xY9VERE1yaTRxaXAwcXc/preview',
  ],
  [
    'https://drive.google.com/file/u/0/d/1y5iOrW7Epj-cNdscnRAVDzUCKaMjjo6r/preview',
    'https://drive.google.com/file/d/1y5iOrW7Epj-cNdscnRAVDzUCKaMjjo6r/preview',
  ],
  [
    'http://drive.google.com/file/d/1mfIjYMk3XStUeBh5Wo3GTofVdqVbEK1f/view?usp=drive_link',
    'https://drive.google.com/file/d/1mfIjYMk3XStUeBh5Wo3GTofVdqVbEK1f/preview',
  ],
  [
    'https://docs.google.com/open?id=1-Y-8cPyGXZKDSo4wl4HgZ6-t2c1pH10_&usp=sharing',
    'https://drive.google.com/file/d/1-Y-8cPyGXZKDSo4wl4HgZ6-t2c1pH10_/preview',
  ],
  [
    'https://drive.google.com/open?id=0Bzq4uXIf8dNTVS1wQl9sME5FcFE&resourcekey=0-aeSGEHR1GEcB98yGmsP_XA',
    'https://drive.google.com/file/d/0Bzq4uXIf8dNTVS1wQl9sME5FcFE/preview?resourcekey=0-aeSGEHR1GEcB98yGmsP_XA',
  ],
  [
    'https://drive.google.com/drive/folders/1ueGbF6A5QtIqeuEZXvAJZe2UQt0O_eAH?usp=sharing',
    'https://drive.google.com/embeddedfolderview?id=1ueGbF6A5QtIqeuEZXvAJZe2UQt0O_eAH',
  ],
  [
    'https://drive.google.com/embeddedfolderview?id=1rynR0Eiedseu3VZ-7fk1cX6pgRcLmJOE#grid',
    'https://drive.google.com/embeddedfolderview?id=1rynR0Eiedseu3VZ-7fk1cX6pgRcLmJOE',
  ],
  [
    'https://docs.google.com/embeddedfolderview?id=1inhF0kfQE_Q4XytgjWg59zq6CXr4lHpS',
    'https://drive.google.com/embeddedfolderview?id=1inhF0kfQE_Q4XytgjWg59zq6CXr4lHpS',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://drive.google.com/file/d/1y5iOrW7Epj-cNdscnRAVDzUCKaMjjo6r/preview',
    'https://drive.google.com/file/d/1y5iOrW7Epj-cNdscnRAVDzUCKaMjjo6r/view',
  ],
  [
    'https://drive.google.com/embeddedfolderview?id=1inhF0kfQE_Q4XytgjWg59zq6CXr4lHpS',
    'https://drive.google.com/drive/folders/1inhF0kfQE_Q4XytgjWg59zq6CXr4lHpS',
  ],
]

describe('googledrive', () => {
  it.each(embedCases)('should read %s as the %s frame', (value, key, params) => {
    expectRead(googledrive, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(googledrive.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(googledrive, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(googledrive.getPageUrl(value)).toBe(expected)
  })
})
