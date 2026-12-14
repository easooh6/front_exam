import ThemeToggle from '../components/ui/ThemeToggle.jsx'
import UnitsToggle from '../components/ui/UnitsToggle.jsx'

export default function SettingsPage() {
  return (
    <>
      <h1>Настройки</h1>
      <section>
        <h2>Тема оформления</h2>
        <ThemeToggle />
      </section>
      <section>
        <h2>Единицы температуры</h2>
        <UnitsToggle />
      </section>
      <p>Настройки сохраняются в этом браузере.</p>
    </>
  )
}
