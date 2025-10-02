import Link from 'next/link';
import { Leaf, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';

export default function WelcomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 bg-gradient-to-b from-background to-secondary/20">
      <div className="w-full max-w-6xl mx-auto flex flex-col items-center text-center">
        <header className="mb-8">
          <div className="inline-flex items-center gap-4 mb-4">
            <Leaf className="w-12 h-12 text-primary" />
            <h1 className="text-6xl font-headline tracking-tight text-foreground">
              QForest
            </h1>
          </div>
          <p className="text-xl text-muted-foreground font-body max-w-3xl mx-auto">
            Bienvenido al futuro del análisis de reforestación. Utilice el poder de la IA para obtener información invaluable y optimizar su impacto ambiental.
          </p>
        </header>

        <Card className="w-full max-w-4xl shadow-2xl border-2 border-primary/20 overflow-hidden mb-12">
            <div className="relative aspect-video w-full">
                <Image
                    src="https://images.unsplash.com/photo-1518837695005-2083093ee35b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxhZXJpYWwlMjBmb3Jlc3R8ZW58MHx8fHwxNzU5NjcwOTM0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Aerial view of a lush forest"
                    fill
                    className="object-cover"
                    data-ai-hint="aerial forest"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
        </Card>
        
        <Link href="/analysis">
          <Button size="lg" className="group text-lg py-7 px-10">
            Empecemos
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
        

        <footer className="text-center mt-12 text-sm text-muted-foreground">
          <p>
            Transformando datos en árboles.
          </p>
        </footer>
      </div>
    </main>
  );
}
