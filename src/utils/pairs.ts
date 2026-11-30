export type PathPair = [key: string, value: string]

// The key and value pairs of a path that reads its segments two at a time, as Zend's
// `/key/value/key/value`, in the order written, or undefined for an odd count.
export const parsePathPairs = (segments: Array<string>): Array<PathPair> | undefined => {
  if (segments.length % 2 !== 0) {
    return
  }

  const pairs: Array<PathPair> = []

  for (let index = 0; index < segments.length; index += 2) {
    const [key, value] = segments.slice(index, index + 2)

    pairs.push([key, value])
  }

  return pairs
}

// The segments of a path from its key and value pairs, in the order given.
export const flattenPathPairs = (pairs: Array<PathPair>): Array<string> => {
  return pairs.flat()
}
