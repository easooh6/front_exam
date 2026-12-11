export const MAX_NOTE_LENGTH = 200
export const CITY_MIN_LENGTH = 2
export const CITY_MAX_LENGTH = 100
const COUNTRY_CODE_PATTERN = /^[A-Za-z]{2}$/

export function validateAddCity({ city = '', country = '', note = '' } = {}) {
  const errors = {}
  const cityLength = city.trim().length
  if (cityLength < CITY_MIN_LENGTH || cityLength > CITY_MAX_LENGTH) {
    errors.city = `Название города: от ${CITY_MIN_LENGTH} до ${CITY_MAX_LENGTH} символов`
  }
  if (!COUNTRY_CODE_PATTERN.test(country.trim())) errors.country = 'Код страны: две латинские буквы'
  if (note.length > MAX_NOTE_LENGTH) errors.note = `Не более ${MAX_NOTE_LENGTH} символов`
  return errors
}
