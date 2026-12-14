import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getWeatherByCity } from '../api/weatherApi.jsx'
import Button from '../components/ui/Button.jsx'
import FormField from '../components/ui/FormField.jsx'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { validateAddCity } from '../utils/validation.jsx'
import styles from './AddCityPage.module.css'

const EMPTY_VALUES = { city: '', country: '', note: '' }
const NOT_FOUND_STATUS = 404

export default function AddCityPage() {
  const { addCustomCity } = useFavorites()
  const [values, setValues] = useState(EMPTY_VALUES)
  const [touched, setTouched] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [notFound, setNotFound] = useState(false)
  const [requestFailed, setRequestFailed] = useState(false)
  const [savedCity, setSavedCity] = useState(null)

  const errors = validateAddCity(values)
  const isValid = Object.keys(errors).length === 0
  const cityError = notFound ? 'City not found' : touched.city && errors.city

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
    setNotFound(false)
    setRequestFailed(false)
  }

  const handleBlur = (event) => {
    const { name } = event.target
    setTouched((previous) => ({ ...previous, [name]: true }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!isValid || submitting) return
    setSubmitting(true)
    setRequestFailed(false)
    try {
      const weather = await getWeatherByCity(values.city.trim(), values.country.trim().toUpperCase())
      addCustomCity({ city: weather.city, country: weather.country, note: values.note.trim() })
      setSavedCity(weather.city)
    } catch (error) {
      if (error.status === NOT_FOUND_STATUS) setNotFound(true)
      else setRequestFailed(true)
    } finally {
      setSubmitting(false)
    }
  }

  const handleAddAnother = () => {
    setValues(EMPTY_VALUES)
    setTouched({})
    setSavedCity(null)
  }

  if (savedCity) {
    return (
      <>
        <h1>Add a city</h1>
        <p role="status">{savedCity} was added to My cities.</p>
        <div className={styles.actions}>
          <Button autoFocus onClick={handleAddAnother}>
            Add another
          </Button>
          <Link to="/favorites">Go to favorites</Link>
        </div>
      </>
    )
  }

  return (
    <>
      <h1>Add a city</h1>
      <form className={styles.form} noValidate onSubmit={handleSubmit}>
        <FormField id="city" label="City" error={cityError} hint="For example, Astana">
          <input name="city" value={values.city} onChange={handleChange} onBlur={handleBlur} />
        </FormField>
        <FormField
          id="country"
          label="Country code"
          error={touched.country && errors.country}
          hint="Two Latin letters, for example KZ"
        >
          <input name="country" value={values.country} onChange={handleChange} onBlur={handleBlur} />
        </FormField>
        <FormField id="note" label="Note" error={touched.note && errors.note} hint="Optional, up to 200 characters">
          <textarea name="note" rows={3} value={values.note} onChange={handleChange} onBlur={handleBlur} />
        </FormField>
        {requestFailed ? (
          <p className={styles.error} role="alert">
            Could not check the city. Please try again.
          </p>
        ) : null}
        <Button type="submit" disabled={!isValid || submitting}>
          {submitting ? 'Checking…' : 'Add city'}
        </Button>
      </form>
    </>
  )
}
