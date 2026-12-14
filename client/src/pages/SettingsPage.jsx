import ThemeToggle from '../components/ui/ThemeToggle.jsx'
import UnitsToggle from '../components/ui/UnitsToggle.jsx'

export default function SettingsPage() {
  return (
    <>
      <h1>Settings</h1>
      <section>
        <h2>Color theme</h2>
        <ThemeToggle />
      </section>
      <section>
        <h2>Temperature units</h2>
        <UnitsToggle />
      </section>
      <p>Settings are saved in this browser.</p>
    </>
  )
}
