import { camelizeKeys } from 'humps'

export function camelizeKeysAs<T>(object: unknown): T {
  return camelizeKeys(object, function (key, convert) {
    // Don't camelize expected inputs.
    return /^[A-Z0-9_]+$/.test(key) ? key : convert(key)
  }) as unknown as T
}
