export const MAX_NOTE_LENGTH = 200
export const CITY_MIN_LENGTH = 2
export const CITY_MAX_LENGTH = 100
const COUNTRY_CODE_PATTERN = /^[A-Za-z]{2}$/

export function validateAddCity({ city = '', country = '', note = '' } = {}) {
  const errors = {}
  const cityLength = city.trim().length
  if (cityLength < CITY_MIN_LENGTH || cityLength > CITY_MAX_LENGTH) {
    errors.city = `City name: ${CITY_MIN_LENGTH} to ${CITY_MAX_LENGTH} characters`
  }
  if (!COUNTRY_CODE_PATTERN.test(country.trim())) errors.country = 'Country code: two Latin letters'
  if (note.length > MAX_NOTE_LENGTH) errors.note = `No more than ${MAX_NOTE_LENGTH} characters`
  return errors
}
