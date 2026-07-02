import { Link } from 'react-router-dom'
import { Hexagon } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/70 backdrop-blur-xl transition-all duration-300">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex items-center gap-2.5 transition-all duration-300 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md"
        >
          <div className="flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
            <Hexagon className="h-6 w-6 text-primary stroke-[1.5]" />
          </div>
          <span className="font-semibold text-[15px] tracking-tight">Projeto Vazio</span>
        </Link>

        <nav className="flex items-center gap-6">
          {/* Espaço para links de navegação futuros */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <a
              href="#"
              className="hover:text-foreground transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:origin-bottom-left hover:after:scale-x-100"
            >
              Início
            </a>
            <a
              href="#"
              className="hover:text-foreground transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:origin-bottom-left hover:after:scale-x-100"
            >
              Sobre
            </a>
          </div>

          <Button className="rounded-full px-6 h-9 text-xs sm:text-sm font-medium transition-transform active:scale-95">
            Começar
          </Button>
        </nav>
      </div>
    </header>
  )
}
