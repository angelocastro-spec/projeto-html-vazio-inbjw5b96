import { useLocation, Link } from 'react-router-dom'
import { useEffect } from 'react'
import { FileQuestion } from 'lucide-react'
import { Button } from '@/components/ui/button'

const NotFound = () => {
  const location = useLocation()

  useEffect(() => {
    console.error('404 Error: User attempted to access non-existent route:', location.pathname)
  }, [location.pathname])

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background font-sans">
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center animate-fade-in-up">
        <div className="bg-secondary/40 p-6 rounded-3xl mb-8">
          <FileQuestion className="h-16 w-16 text-muted-foreground stroke-[1.5]" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Página não encontrada
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-md">
          A rota que você tentou acessar não existe ou foi movida.
        </p>
        <Button asChild variant="default" className="rounded-full px-8">
          <Link to="/">Voltar para o Início</Link>
        </Button>
      </div>
    </div>
  )
}

export default NotFound
