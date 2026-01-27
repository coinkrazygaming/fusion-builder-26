import { Link } from 'react-router-dom';

export default function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-bold">
              F
            </div>
            <h1 className="text-xl font-bold">Fusion</h1>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="text-sm hover:text-primary transition hidden sm:block">
              Dashboard
            </Link>
            <a href="#features" className="text-sm hover:text-primary transition hidden sm:block">
              Features
            </a>
            <Link to="/builder">
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <section className="px-6 py-20 sm:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block mb-6 px-3 py-1 rounded-full bg-accent/10 border border-accent/20">
              <span className="text-sm font-semibold text-accent">The AI-Powered App Builder</span>
            </div>
            
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Build Web Apps{' '}
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                in Minutes
              </span>
            </h2>
            
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Describe what you want. Fusion generates a complete, production-ready app with frontend, backend, database, and deployment — all with AI-powered visual editing.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/builder">
                <button className="w-full sm:w-auto px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition text-lg font-medium">
                  Start Building
                </button>
              </Link>
              <button className="w-full sm:w-auto px-6 py-3 border border-border rounded-md hover:bg-accent hover:text-accent-foreground transition text-lg font-medium">
                Learn More
              </button>
            </div>

            {/* Preview Box */}
            <div className="mt-16 rounded-2xl border border-border bg-card/30 overflow-hidden shadow-2xl aspect-video max-w-3xl mx-auto">
              <div className="w-full h-full bg-gradient-to-br from-primary/5 via-card to-accent/5 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-muted-foreground text-lg">Visual editor with live code sync</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="px-6 py-20 bg-card/20 border-t border-border">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h3 className="text-3xl sm:text-4xl font-bold mb-4">Everything You Need</h3>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                From idea to deployment, Fusion handles the entire development process
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="p-6 rounded-xl border border-border bg-background hover:border-primary/50 transition">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary text-lg font-bold">
                  ⚡
                </div>
                <h4 className="font-semibold text-lg mb-2">AI App Generator</h4>
                <p className="text-sm text-muted-foreground">
                  Describe your app in natural language and Fusion generates complete frontend, backend, and database schemas automatically.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-border bg-background hover:border-primary/50 transition">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary text-lg font-bold">
                  🎨
                </div>
                <h4 className="font-semibold text-lg mb-2">Visual Editor</h4>
                <p className="text-sm text-muted-foreground">
                  Drag-and-drop canvas with responsive design tools, component library, and real-time preview of your changes.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-border bg-background hover:border-primary/50 transition">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary text-lg font-bold">
                  &lt;/&gt;
                </div>
                <h4 className="font-semibold text-lg mb-2">Code ↔ Visual Sync</h4>
                <p className="text-sm text-muted-foreground">
                  Every visual change updates real code. Every code edit updates the visual editor. No fake blocks.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-border bg-background hover:border-primary/50 transition">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary text-lg font-bold">
                  💬
                </div>
                <h4 className="font-semibold text-lg mb-2">AI Copilot</h4>
                <p className="text-sm text-muted-foreground">
                  Chat with AI to enhance your app. Ask for dark mode, Stripe integration, or any other feature modifications.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-border bg-background hover:border-primary/50 transition">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary text-lg font-bold">
                  🚀
                </div>
                <h4 className="font-semibold text-lg mb-2">One-Click Deploy</h4>
                <p className="text-sm text-muted-foreground">
                  Deploy to Vercel, Netlify, or Cloudflare with a single click. Get production-ready apps in seconds.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-border bg-background hover:border-primary/50 transition">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary text-lg font-bold">
                  🌍
                </div>
                <h4 className="font-semibold text-lg mb-2">Export & Control</h4>
                <p className="text-sm text-muted-foreground">
                  Export to GitHub, Docker containers, or standalone executables. Full ownership of your source code.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-6 py-20">
          <div className="max-w-3xl mx-auto text-center p-8 sm:p-12 rounded-2xl bg-gradient-to-r from-primary/10 via-card to-accent/10 border border-primary/20">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">Ready to build?</h3>
            <p className="text-lg text-muted-foreground mb-8">
              Start with a simple idea and watch it become a fully-functional application in minutes.
            </p>
            <Link to="/builder">
              <button className="px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition text-lg font-medium">
                Launch the Builder
              </button>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6 bg-card/30 mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between text-sm text-muted-foreground gap-4">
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
