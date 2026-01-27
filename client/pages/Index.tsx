import { ArrowRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg">Fusion</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/builder" className="text-sm font-medium hover:text-primary transition">
              Builder
            </Link>
            <Link to="/dashboard" className="text-sm font-medium hover:text-primary transition">
              Dashboard
            </Link>
            <Link to="/builder">
              <Button className="gap-2">
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Build Web Apps{' '}
            <span className="text-primary">in Minutes</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Describe what you want. Fusion generates a complete, production-ready app with frontend, backend, database, and deployment — all with AI-powered visual editing.
          </p>

          <Link to="/builder">
            <Button size="lg" className="gap-2">
              Start Building
              <Zap className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
