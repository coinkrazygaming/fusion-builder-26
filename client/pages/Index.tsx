import { ArrowRight, Zap, Palette, Code2, MessageSquare, Rocket, Github, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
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
            <a href="#features" className="text-sm font-medium hover:text-primary transition">
              Features
            </a>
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
          <div className="inline-block mb-6 px-3 py-1 rounded-full bg-accent/10 border border-accent/20">
            <span className="text-sm font-semibold text-accent">The AI-Powered App Builder</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Build Web Apps{' '}
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              in Minutes
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Describe what you want. Fusion generates a complete, production-ready app with frontend, backend, database, and deployment — all with AI-powered visual editing and real-time code synchronization.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/builder">
              <Button size="lg" className="gap-2 w-full sm:w-auto">
                Start Building
                <Rocket className="w-5 h-5" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="gap-2 w-full sm:w-auto">
              <Globe className="w-5 h-5" />
              View Demo
            </Button>
          </div>

          {/* Hero Image/Preview */}
          <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-2xl">
            <div className="aspect-video bg-gradient-to-br from-primary/5 via-card to-accent/5 flex items-center justify-center">
              <div className="text-center">
                <Code2 className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                <p className="text-muted-foreground">Visual editor with live code sync</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-card/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything You Need</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From idea to deployment, Fusion handles the entire development process
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="p-6 rounded-xl border border-border bg-background hover:border-primary/50 transition">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">AI App Generator</h3>
              <p className="text-muted-foreground">
                Describe your app in natural language. Fusion generates complete frontend, backend, database schema, and APIs automatically.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-xl border border-border bg-background hover:border-primary/50 transition">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Palette className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Visual Editor</h3>
              <p className="text-muted-foreground">
                Drag-and-drop canvas with component tree, properties panel, and responsive design tools. Edit layouts, styles, and content visually.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-xl border border-border bg-background hover:border-primary/50 transition">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Code2 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Code ↔ Visual Sync</h3>
              <p className="text-muted-foreground">
                Every visual change updates real code. Every code edit updates the visual editor. No fake blocks, just production code.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-xl border border-border bg-background hover:border-primary/50 transition">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">AI Copilot</h3>
              <p className="text-muted-foreground">
                Chat-based AI that understands your code. Ask it to "Add dark mode" or "Integrate Stripe" and watch it modify your app.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-6 rounded-xl border border-border bg-background hover:border-primary/50 transition">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Rocket className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">One-Click Deploy</h3>
              <p className="text-muted-foreground">
                Deploy to Vercel, Netlify, or Cloudflare with a single click. Real-time preview and production-ready deployments.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-6 rounded-xl border border-border bg-background hover:border-primary/50 transition">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Github className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Export & Control</h3>
              <p className="text-muted-foreground">
                Export to GitHub, Docker containers, or standalone executables. Full control and ownership of your source code.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center p-12 rounded-2xl bg-gradient-to-r from-primary/10 via-card to-accent/10 border border-primary/20">
          <h2 className="text-3xl font-bold mb-4">Ready to build?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Start with a simple idea and watch it become a fully-functional application in minutes.
          </p>
          <Link to="/builder">
            <Button size="lg" className="gap-2">
              Launch the Builder
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6 bg-card/30">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-sm text-muted-foreground">
          <div>© 2024 Fusion. Built with AI.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition">Docs</a>
            <a href="#" className="hover:text-foreground transition">GitHub</a>
            <a href="#" className="hover:text-foreground transition">Status</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
