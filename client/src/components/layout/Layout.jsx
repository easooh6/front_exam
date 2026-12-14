import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Footer from './Footer.jsx'
import Header from './Header.jsx'
import styles from './Layout.module.css'

function useFocusOnNavigation(targetRef) {
  const { pathname } = useLocation()
  const previousPathnameRef = useRef(pathname)

  useEffect(() => {
    if (previousPathnameRef.current === pathname) return
    previousPathnameRef.current = pathname
    window.scrollTo(0, 0)
    targetRef.current?.focus({ preventScroll: true })
  }, [pathname, targetRef])
}

export default function Layout() {
  const mainRef = useRef(null)
  useFocusOnNavigation(mainRef)

  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#main">
        Перейти к содержимому
      </a>
      <Header />
      <main className={styles.main} id="main" ref={mainRef} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
