import { Outlet } from 'react-router-dom'
import Footer from './Footer.jsx'
import Header from './Header.jsx'
import styles from './Layout.module.css'

export default function Layout() {
  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#main">
        Перейти к содержимому
      </a>
      <Header />
      <main className={styles.main} id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
