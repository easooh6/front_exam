import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <>
      <h1>404: page not found</h1>
      <p>The link may be outdated, or the address has a typo.</p>
      <Link to="/">Go to the home page</Link>
    </>
  )
}
