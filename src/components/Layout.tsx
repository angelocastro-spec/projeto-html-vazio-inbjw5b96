/* Layout Component - Wraps the main content with global header and footer */
import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'

export default function Layout() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background selection:bg-primary/10">
      <Header />
      <main className="flex-1 flex flex-col w-full animate-fade-in">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
