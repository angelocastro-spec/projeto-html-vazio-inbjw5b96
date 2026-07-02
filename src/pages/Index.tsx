import { LayoutTemplate } from 'lucide-react'

export default function Index() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-10 min-h-[calc(100vh-theme(spacing.36))]">
      <div className="max-w-3xl mx-auto w-full text-center space-y-10">
        {/* Empty State Illustration with Animation */}
        <div
          className="flex justify-center relative mb-6 animate-fade-in-up"
          style={{ animationDelay: '100ms', opacity: 0 }}
        >
          {/* Subtle glowing background effect */}
          <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full w-40 h-40 mx-auto animate-pulse-soft"></div>

          <div className="relative bg-secondary/30 border border-secondary p-8 rounded-3xl shadow-subtle group hover:shadow-elevation transition-all duration-500 hover:-translate-y-1">
            <LayoutTemplate className="w-16 h-16 sm:w-20 sm:h-20 text-primary/70 stroke-[1.2] transition-transform duration-500 group-hover:scale-105" />
          </div>
        </div>

        {/* Typography Content */}
        <div
          className="space-y-5 animate-fade-in-up"
          style={{ animationDelay: '200ms', opacity: 0 }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-primary">
            Sua tela em branco
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto font-light">
            Um ponto de partida limpo, minimalista e estruturado.
            <br className="hidden sm:block" />
            Adicione suas ideias e comece a construir seu próximo grande projeto.
          </p>
        </div>
      </div>
    </div>
  )
}
