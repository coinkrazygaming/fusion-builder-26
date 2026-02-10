import {
  Zap,
  Palette,
  Code2,
  MessageSquare,
  Rocket,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Index() {
  const features = [
    {
      icon: <Zap className="w-6 h-6 text-yellow-500" />,
      title: "AI App Generator",
      description:
        "Describe your app in natural language and Fusion generates complete frontend, backend, and database schemas automatically.",
    },
    {
      icon: <Palette className="w-6 h-6 text-pink-500" />,
      title: "Visual Editor",
      description:
        "Drag-and-drop canvas with responsive design tools, component library, and real-time preview of your changes.",
    },
    {
      icon: <Code2 className="w-6 h-6 text-blue-500" />,
      title: "Code ↔ Visual Sync",
      description:
        "Every visual change updates real code. Every code edit updates the visual editor. No fake blocks.",
    },
    {
      icon: <MessageSquare className="w-6 h-6 text-purple-500" />,
      title: "AI Copilot",
      description:
        "Chat with AI to enhance your app. Ask for dark mode, Stripe integration, or any other feature modifications.",
    },
    {
      icon: <Rocket className="w-6 h-6 text-emerald-500" />,
      title: "One-Click Deploy",
      description:
        "Deploy to Vercel, Netlify, or Cloudflare with a single click. Get production-ready apps in seconds.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-indigo-500" />,
      title: "Export & Control",
      description:
        "Export to GitHub, Docker containers, or standalone executables. Full ownership of your source code.",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/20">
              <span className="text-xl font-bold text-primary-foreground">
                F
              </span>
            </div>
            <span className="text-xl font-bold tracking-tight">Fusion</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              Pricing
            </a>
            <a
              href="/dashboard"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              Dashboard
            </a>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild className="hidden sm:flex">
              <a href="/dashboard">Log in</a>
            </Button>
            <Button
              asChild
              className="rounded-full px-6 shadow-lg shadow-primary/20"
            >
              <a href="/builder">Get Started</a>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] pointer-events-none -z-10 overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-[20%] right-[-5%] w-[30%] h-[30%] bg-pink-500/10 rounded-full blur-[100px]" />
        </div>

        <div className="container text-center">
          <Badge
            variant="outline"
            className="mb-6 px-4 py-1.5 border-primary/20 bg-primary/5 text-primary rounded-full animate-in fade-in slide-in-from-bottom-3 duration-500"
          >
            <Sparkles className="w-3.5 h-3.5 mr-2 fill-primary/20" />
            The AI-Powered Full-Stack Builder
          </Badge>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight lg:text-8xl mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            Build Web Apps <br />
            <span className="bg-gradient-to-r from-primary via-pink-500 to-primary bg-[length:200%_auto] animate-gradient bg-clip-text text-transparent">
              in Minutes
            </span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-5 duration-700 delay-200">
            Describe what you want. Fusion generates a complete,
            production-ready app with frontend, backend, database, and
            deployment — all with AI-powered visual editing.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-20 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
            <Button
              size="lg"
              asChild
              className="h-14 px-8 rounded-full text-lg font-semibold shadow-xl shadow-primary/25"
            >
              <a href="/builder">
                Start Building Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-8 rounded-full text-lg font-semibold bg-background/50 backdrop-blur-sm"
            >
              View Showcase
            </Button>
          </div>

          {/* Hero Preview */}
          <div className="relative max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-pink-500/50 rounded-2xl blur opacity-20" />
            <div className="relative bg-background border rounded-2xl shadow-2xl overflow-hidden aspect-[16/10]">
              <div className="absolute inset-0 bg-muted flex items-center justify-center group cursor-pointer">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                    <Layers className="w-10 h-10 text-primary" />
                  </div>
                  <p className="font-bold text-2xl mb-2">
                    Visual Editor Preview
                  </p>
                  <p className="text-muted-foreground">
                    Click to watch the interactive demo
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-muted/30">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              Everything You Need
            </h2>
            <p className="text-lg text-muted-foreground">
              From idea to deployment, Fusion handles the entire development
              process so you can focus on building what matters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-8 rounded-3xl border bg-background hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-muted group-hover:bg-primary/10 flex items-center justify-center mb-6 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20">
        <div className="container text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-12">
            Trusted by builders at
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="text-2xl font-black">STUDIO</div>
            <div className="text-2xl font-black italic">VANTAGE</div>
            <div className="text-2xl font-black tracking-tighter">PRISM</div>
            <div className="text-2xl font-black underline decoration-primary decoration-4">
              LEVEL
            </div>
            <div className="text-2xl font-black">COBALT</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container">
          <div className="relative rounded-[2.5rem] bg-primary overflow-hidden p-12 md:p-24 text-center text-primary-foreground shadow-2xl shadow-primary/20">
            <div className="absolute top-0 right-0 w-[50%] h-[100%] bg-white/5 skew-x-12 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[30%] h-[50%] bg-black/5 -skew-x-12 -translate-x-1/2" />

            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8">
                Ready to bring your ideas to life?
              </h2>
              <p className="text-xl md:text-2xl text-primary-foreground/80 mb-10 leading-relaxed">
                Start building today with the world's most advanced AI-powered
                application platform. No credit card required.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                <Button
                  size="lg"
                  variant="secondary"
                  asChild
                  className="h-14 px-10 rounded-full text-lg font-bold shadow-xl"
                >
                  <a href="/builder">Get Started Free</a>
                </Button>
                <div className="flex items-center gap-2 text-primary-foreground/70 font-medium">
                  <CheckCircle2 className="w-5 h-5" />
                  No code required
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-muted/10">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary/20 text-primary font-bold">
              F
            </div>
            <span className="font-bold text-foreground">Fusion</span>
            <span className="ml-4">
              © 2024 Fusion Inc. All rights reserved.
            </span>
          </div>
          <div className="flex items-center gap-8">
            <a href="#" className="hover:text-primary transition-colors">
              Documentation
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Twitter
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              GitHub
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          animation: gradient 6s ease infinite;
        }
      `}</style>
    </div>
  );
}
