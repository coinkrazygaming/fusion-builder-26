export default function Index() {
  const features = [
    {
      icon: "⚡",
      title: "AI App Generator",
      description:
        "Describe your app in natural language and Fusion generates complete frontend, backend, and database schemas automatically.",
    },
    {
      icon: "🎨",
      title: "Visual Editor",
      description:
        "Drag-and-drop canvas with responsive design tools, component library, and real-time preview of your changes.",
    },
    {
      icon: "</>",
      title: "Code ↔ Visual Sync",
      description:
        "Every visual change updates real code. Every code edit updates the visual editor. No fake blocks.",
    },
    {
      icon: "💬",
      title: "AI Copilot",
      description:
        "Chat with AI to enhance your app. Ask for dark mode, Stripe integration, or any other feature modifications.",
    },
    {
      icon: "🚀",
      title: "One-Click Deploy",
      description:
        "Deploy to Vercel, Netlify, or Cloudflare with a single click. Get production-ready apps in seconds.",
    },
    {
      icon: "🌍",
      title: "Export & Control",
      description:
        "Export to GitHub, Docker containers, or standalone executables. Full ownership of your source code.",
    },
  ];

  return (
    <div
      style={{ minHeight: "100vh", background: "#f9fafb", color: "#1f2937" }}
    >
      {/* Navigation */}
      <nav
        style={{
          padding: "1rem 1.5rem",
          borderBottom: "1px solid #e5e7eb",
          background: "#fff",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}
          >
            <div
              style={{
                width: "2rem",
                height: "2rem",
                borderRadius: "0.5rem",
                background: "linear-gradient(135deg, #7c3aed, #ec4899)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontSize: "1rem",
                fontWeight: "bold",
              }}
            >
              F
            </div>
            <span style={{ fontSize: "1.25rem", fontWeight: "bold" }}>
              Fusion
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
            <a
              href="#features"
              style={{
                fontSize: "0.875rem",
                textDecoration: "none",
                color: "#666",
                cursor: "pointer",
              }}
            >
              Features
            </a>
            <a
              href="/dashboard"
              style={{
                fontSize: "0.875rem",
                textDecoration: "none",
                color: "#666",
                cursor: "pointer",
              }}
            >
              Dashboard
            </a>
            <a
              href="/builder"
              style={{
                padding: "0.5rem 1rem",
                background: "#7c3aed",
                color: "#fff",
                borderRadius: "0.375rem",
                textDecoration: "none",
                fontSize: "0.875rem",
                fontWeight: "500",
              }}
            >
              Get Started
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        style={{
          padding: "4rem 1.5rem",
          textAlign: "center",
          maxWidth: "1280px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "0.375rem 0.75rem",
            borderRadius: "9999px",
            background: "rgba(236, 72, 153, 0.1)",
            border: "1px solid rgba(236, 72, 153, 0.3)",
            marginBottom: "1.5rem",
          }}
        >
          <span
            style={{
              fontSize: "0.875rem",
              fontWeight: "600",
              color: "#ec4899",
            }}
          >
            The AI-Powered App Builder
          </span>
        </div>

        <h1
          style={{
            fontSize: "clamp(2rem, 5vw, 3.75rem)",
            fontWeight: "700",
            marginBottom: "1.5rem",
            lineHeight: "1.2",
            maxWidth: "1000px",
            margin: "0 auto 1.5rem",
          }}
        >
          Build Web Apps{" "}
          <span
            style={{
              background: "linear-gradient(90deg, #7c3aed, #ec4899, #7c3aed)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            in Minutes
          </span>
        </h1>

        <p
          style={{
            fontSize: "1.125rem",
            color: "#666",
            maxWidth: "640px",
            margin: "0 auto 2rem",
          }}
        >
          Describe what you want. Fusion generates a complete, production-ready
          app with frontend, backend, database, and deployment — all with
          AI-powered visual editing.
        </p>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "4rem",
          }}
        >
          <a
            href="/builder"
            style={{
              display: "inline-block",
              padding: "0.75rem 1.5rem",
              background: "#7c3aed",
              color: "#fff",
              borderRadius: "0.375rem",
              textDecoration: "none",
              fontSize: "1rem",
              fontWeight: "500",
            }}
          >
            Start Building →
          </a>
        </div>

        {/* Preview Box */}
        <div
          style={{
            borderRadius: "1rem",
            border: "1px solid #e5e7eb",
            background: "rgba(236, 72, 153, 0.05)",
            aspectRatio: "16 / 9",
            maxWidth: "960px",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <p style={{ color: "#999" }}>Visual editor with live code sync</p>
        </div>
      </section>

      {/* Features Section */}
      <section
        style={{
          padding: "4rem 1.5rem",
          background: "rgba(124, 58, 237, 0.03)",
          borderTop: "1px solid #e5e7eb",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <h2
              style={{
                fontSize: "2.25rem",
                fontWeight: "700",
                marginBottom: "1rem",
              }}
            >
              Everything You Need
            </h2>
            <p
              style={{
                fontSize: "1.125rem",
                color: "#666",
                maxWidth: "640px",
                margin: "0 auto",
              }}
            >
              From idea to deployment, Fusion handles the entire development
              process
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {features.map((feature, index) => (
              <div
                key={index}
                style={{
                  padding: "1.5rem",
                  borderRadius: "0.75rem",
                  border: "1px solid #e5e7eb",
                  background: "#fff",
                  transition: "all 0.2s",
                }}
              >
                <div
                  style={{
                    width: "3rem",
                    height: "3rem",
                    borderRadius: "0.5rem",
                    background: "rgba(124, 58, 237, 0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.5rem",
                    marginBottom: "1rem",
                  }}
                >
                  {feature.icon}
                </div>
                <h3
                  style={{
                    fontSize: "1.125rem",
                    fontWeight: "600",
                    marginBottom: "0.5rem",
                  }}
                >
                  {feature.title}
                </h3>
                <p style={{ fontSize: "0.875rem", color: "#666" }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        style={{
          padding: "3rem 1.5rem",
          maxWidth: "1280px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            textAlign: "center",
            padding: "3rem",
            borderRadius: "1rem",
            background:
              "linear-gradient(135deg, rgba(124, 58, 237, 0.1), rgba(236, 72, 153, 0.1))",
            border: "1px solid rgba(124, 58, 237, 0.2)",
          }}
        >
          <h2
            style={{
              fontSize: "1.875rem",
              fontWeight: "700",
              marginBottom: "1rem",
            }}
          >
            Ready to build?
          </h2>
          <p
            style={{
              fontSize: "1.125rem",
              color: "#666",
              marginBottom: "2rem",
              maxWidth: "640px",
              margin: "0 auto 2rem",
            }}
          >
            Start with a simple idea and watch it become a fully-functional
            application in minutes.
          </p>
          <a
            href="/builder"
            style={{
              display: "inline-block",
              padding: "0.75rem 1.5rem",
              background: "#7c3aed",
              color: "#fff",
              borderRadius: "0.375rem",
              textDecoration: "none",
              fontSize: "1rem",
              fontWeight: "500",
            }}
          >
            Launch the Builder
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid #e5e7eb",
          padding: "2rem 1.5rem",
          background: "rgba(124, 58, 237, 0.03)",
          marginTop: "4rem",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
            flexWrap: "wrap",
            fontSize: "0.875rem",
            color: "#999",
          }}
        >
          <div>© 2024 Fusion. Built with AI.</div>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <a href="#" style={{ color: "#999", textDecoration: "none" }}>
              Docs
            </a>
            <a href="#" style={{ color: "#999", textDecoration: "none" }}>
              GitHub
            </a>
            <a href="#" style={{ color: "#999", textDecoration: "none" }}>
              Status
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
