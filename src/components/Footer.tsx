import { Badge } from '@/components/ui/badge'

export function Footer() {
  return (
    <footer className="border-t bg-background/50 backdrop-blur-sm mt-auto">
      <div className="container mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 py-6 md:h-20 md:flex-row md:py-0 px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
          &copy; {new Date().getFullYear()} Projeto Vazio. Uma base minimalista para suas ideias.
        </p>
        <div className="flex items-center gap-4">
          <Badge
            variant="secondary"
            className="font-normal text-xs tracking-wide bg-secondary/50 hover:bg-secondary/80 transition-colors"
          >
            Tela em Branco
          </Badge>
          <div className="h-4 w-px bg-border" />
          <span className="text-xs text-muted-foreground font-medium">Criado com Skip</span>
        </div>
      </div>
    </footer>
  )
}
