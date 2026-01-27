import { useState, useEffect } from "react";

interface Project {
  id: string;
  name: string;
  description: string;
  created: string;
  updated: string;
  status: "draft" | "published";
  color: string;
}

const COLORS = [
  "from-blue-400 to-blue-600",
  "from-green-400 to-green-600",
  "from-purple-400 to-purple-600",
  "from-pink-400 to-pink-600",
  "from-yellow-400 to-yellow-600",
  "from-red-400 to-red-600",
];

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [showNewProject, setShowNewProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");
  const [newProjectDesc, setNewProjectDesc] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [editingId, setEditingId] = useState<string | null>(null);

  // Load projects from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("fusion_projects");
    if (saved) {
      setProjects(JSON.parse(saved));
    } else {
      // Initialize with sample projects
      const sampleProjects: Project[] = [
        {
          id: "1",
          name: "SaaS Dashboard",
          description: "Analytics dashboard with auth and billing integration",
          created: new Date(
            Date.now() - 10 * 24 * 60 * 60 * 1000,
          ).toLocaleDateString(),
          updated: new Date(
            Date.now() - 2 * 24 * 60 * 60 * 1000,
          ).toLocaleDateString(),
          status: "published",
          color: COLORS[0],
        },
        {
          id: "2",
          name: "E-commerce Store",
          description: "Full-featured online store with Stripe checkout",
          created: new Date(
            Date.now() - 15 * 24 * 60 * 60 * 1000,
          ).toLocaleDateString(),
          updated: new Date(
            Date.now() - 1 * 24 * 60 * 60 * 1000,
          ).toLocaleDateString(),
          status: "published",
          color: COLORS[1],
        },
        {
          id: "3",
          name: "Blog Platform",
          description: "Modern blogging platform with CMS capabilities",
          created: new Date(
            Date.now() - 20 * 24 * 60 * 60 * 1000,
          ).toLocaleDateString(),
          updated: new Date().toLocaleDateString(),
          status: "draft",
          color: COLORS[2],
        },
      ];
      setProjects(sampleProjects);
      localStorage.setItem("fusion_projects", JSON.stringify(sampleProjects));
    }
  }, []);

  // Save projects to localStorage whenever they change
  const saveProjects = (updatedProjects: Project[]) => {
    setProjects(updatedProjects);
    localStorage.setItem("fusion_projects", JSON.stringify(updatedProjects));
  };

  const createProject = () => {
    if (!newProjectName.trim()) return;

    const project: Project = {
      id: Date.now().toString(),
      name: newProjectName,
      description: newProjectDesc,
      created: new Date().toLocaleDateString(),
      updated: new Date().toLocaleDateString(),
      status: "draft",
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    };

    saveProjects([...projects, project]);
    setNewProjectName("");
    setNewProjectDesc("");
    setShowNewProject(false);
  };

  const deleteProject = (id: string) => {
    saveProjects(projects.filter((p) => p.id !== id));
  };

  const updateProjectStatus = (id: string, status: "draft" | "published") => {
    const updated = projects.map((p) =>
      p.id === id
        ? { ...p, status, updated: new Date().toLocaleDateString() }
        : p,
    );
    saveProjects(updated);
  };

  const filteredProjects = projects.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div
      style={{ minHeight: "100vh", background: "#f9fafb", color: "#1f2937" }}
    >
      {/* Header */}
      <header
        style={{
          padding: "1.5rem",
          borderBottom: "1px solid #e5e7eb",
          background: "#fff",
          position: "sticky",
          top: 0,
          zIndex: 40,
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
            <h1 style={{ fontSize: "1.5rem", fontWeight: "bold" }}>Fusion</h1>
          </div>
          <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
            <a
              href="/"
              style={{
                textDecoration: "none",
                color: "#666",
                fontSize: "0.875rem",
              }}
            >
              Home
            </a>
            <button
              onClick={() => setShowNewProject(true)}
              style={{
                padding: "0.5rem 1rem",
                background: "#7c3aed",
                color: "#fff",
                border: "none",
                borderRadius: "0.375rem",
                cursor: "pointer",
                fontSize: "0.875rem",
                fontWeight: "500",
              }}
            >
              + New Project
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        style={{ maxWidth: "1280px", margin: "0 auto", padding: "2rem 1.5rem" }}
      >
        <div style={{ marginBottom: "2rem" }}>
          <h2
            style={{
              fontSize: "2rem",
              fontWeight: "bold",
              marginBottom: "0.5rem",
            }}
          >
            Projects
          </h2>
          <p style={{ color: "#666" }}>
            Manage and create your AI-powered applications
          </p>
        </div>

        {/* New Project Modal */}
        {showNewProject && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(0, 0, 0, 0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 50,
            }}
            onClick={() => setShowNewProject(false)}
          >
            <div
              style={{
                background: "#fff",
                padding: "2rem",
                borderRadius: "0.75rem",
                maxWidth: "500px",
                width: "90%",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3
                style={{
                  fontSize: "1.25rem",
                  fontWeight: "bold",
                  marginBottom: "1.5rem",
                }}
              >
                Create New Project
              </h3>
              <div style={{ marginBottom: "1.5rem" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "0.5rem",
                    fontWeight: "500",
                  }}
                >
                  Project Name
                </label>
                <input
                  type="text"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  placeholder="e.g., My Awesome App"
                  style={{
                    width: "100%",
                    padding: "0.75rem",
                    border: "1px solid #e5e7eb",
                    borderRadius: "0.375rem",
                    fontSize: "1rem",
                    boxSizing: "border-box",
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") createProject();
                  }}
                />
              </div>
              <div style={{ marginBottom: "1.5rem" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "0.5rem",
                    fontWeight: "500",
                  }}
                >
                  Description (optional)
                </label>
                <textarea
                  value={newProjectDesc}
                  onChange={(e) => setNewProjectDesc(e.target.value)}
                  placeholder="Describe what your app will do..."
                  style={{
                    width: "100%",
                    padding: "0.75rem",
                    border: "1px solid #e5e7eb",
                    borderRadius: "0.375rem",
                    fontSize: "1rem",
                    boxSizing: "border-box",
                    fontFamily: "inherit",
                    minHeight: "100px",
                    resize: "vertical",
                  }}
                />
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "1rem",
                  justifyContent: "flex-end",
                }}
              >
                <button
                  onClick={() => setShowNewProject(false)}
                  style={{
                    padding: "0.75rem 1.5rem",
                    border: "1px solid #e5e7eb",
                    borderRadius: "0.375rem",
                    background: "#fff",
                    cursor: "pointer",
                    fontSize: "1rem",
                  }}
                >
                  Cancel
                </button>
                <button
                  onClick={createProject}
                  style={{
                    padding: "0.75rem 1.5rem",
                    background: "#7c3aed",
                    color: "#fff",
                    border: "none",
                    borderRadius: "0.375rem",
                    cursor: "pointer",
                    fontSize: "1rem",
                    fontWeight: "500",
                  }}
                >
                  Create Project
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Toolbar */}
        <div
          style={{
            display: "flex",
            gap: "1rem",
            marginBottom: "2rem",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <div style={{ flex: 1, minWidth: "250px", position: "relative" }}>
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: "100%",
                padding: "0.75rem 1rem 0.75rem 2.5rem",
                border: "1px solid #e5e7eb",
                borderRadius: "0.375rem",
                fontSize: "1rem",
                boxSizing: "border-box",
              }}
            />
            <span
              style={{
                position: "absolute",
                left: "0.75rem",
                top: "0.75rem",
                color: "#999",
              }}
            >
              🔍
            </span>
          </div>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button
              onClick={() => setViewMode("grid")}
              style={{
                padding: "0.5rem 1rem",
                background: viewMode === "grid" ? "#7c3aed" : "#fff",
                color: viewMode === "grid" ? "#fff" : "#666",
                border: "1px solid #e5e7eb",
                borderRadius: "0.375rem",
                cursor: "pointer",
                fontSize: "0.875rem",
              }}
            >
              ⊞ Grid
            </button>
            <button
              onClick={() => setViewMode("list")}
              style={{
                padding: "0.5rem 1rem",
                background: viewMode === "list" ? "#7c3aed" : "#fff",
                color: viewMode === "list" ? "#fff" : "#666",
                border: "1px solid #e5e7eb",
                borderRadius: "0.375rem",
                cursor: "pointer",
                fontSize: "0.875rem",
              }}
            >
              ☰ List
            </button>
          </div>
        </div>

        {/* Grid View */}
        {viewMode === "grid" && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {/* New Project Card */}
            <div
              onClick={() => setShowNewProject(true)}
              style={{
                padding: "2rem",
                borderRadius: "0.75rem",
                border: "2px dashed #e5e7eb",
                background: "transparent",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "300px",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "#7c3aed";
                (e.currentTarget as HTMLElement).style.background =
                  "rgba(124, 58, 237, 0.02)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "#e5e7eb";
                (e.currentTarget as HTMLElement).style.background =
                  "transparent";
              }}
            >
              <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>➕</div>
              <h3 style={{ fontWeight: "600", fontSize: "1.125rem" }}>
                Create New Project
              </h3>
              <p
                style={{
                  fontSize: "0.875rem",
                  color: "#666",
                  marginTop: "0.5rem",
                }}
              >
                Start building your next app
              </p>
            </div>

            {/* Project Cards */}
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                style={{
                  borderRadius: "0.75rem",
                  border: "1px solid #e5e7eb",
                  background: "#fff",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    height: "150px",
                    background: `linear-gradient(135deg, var(--color1), var(--color2))`,
                    backgroundImage: `linear-gradient(135deg, rgb(${Math.random() * 200 + 50}, ${Math.random() * 200 + 50}, ${Math.random() * 200 + 50}), rgb(${Math.random() * 200 + 50}, ${Math.random() * 200 + 50}, ${Math.random() * 200 + 50}))`,
                  }}
                />
                <div
                  style={{
                    padding: "1.5rem",
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "start",
                      marginBottom: "0.5rem",
                    }}
                  >
                    <div>
                      <h3
                        style={{
                          fontWeight: "600",
                          fontSize: "1.125rem",
                          marginBottom: "0.25rem",
                        }}
                      >
                        {project.name}
                      </h3>
                      <p style={{ fontSize: "0.75rem", color: "#999" }}>
                        {project.updated}
                      </p>
                    </div>
                    <span
                      style={{
                        fontSize: "0.75rem",
                        padding: "0.25rem 0.75rem",
                        borderRadius: "9999px",
                        background:
                          project.status === "published"
                            ? "rgba(34, 197, 94, 0.1)"
                            : "rgba(234, 179, 8, 0.1)",
                        color:
                          project.status === "published"
                            ? "#22c55e"
                            : "#eab308",
                        fontWeight: "500",
                      }}
                    >
                      {project.status}
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "0.875rem",
                      color: "#666",
                      marginBottom: "1rem",
                      flex: 1,
                    }}
                  >
                    {project.description}
                  </p>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <a
                      href="/builder"
                      style={{
                        flex: 1,
                        padding: "0.5rem",
                        background: "#7c3aed",
                        color: "#fff",
                        textAlign: "center",
                        borderRadius: "0.375rem",
                        textDecoration: "none",
                        fontSize: "0.875rem",
                        fontWeight: "500",
                        border: "none",
                        cursor: "pointer",
                      }}
                    >
                      Edit
                    </a>
                    <button
                      onClick={() => {
                        const newStatus =
                          project.status === "draft" ? "published" : "draft";
                        updateProjectStatus(project.id, newStatus);
                      }}
                      style={{
                        padding: "0.5rem 0.75rem",
                        border: "1px solid #e5e7eb",
                        borderRadius: "0.375rem",
                        background: "#fff",
                        cursor: "pointer",
                        fontSize: "0.75rem",
                      }}
                      title={`Change status to ${project.status === "draft" ? "published" : "draft"}`}
                    >
                      {project.status === "draft" ? "📤" : "💾"}
                    </button>
                    <button
                      onClick={() => deleteProject(project.id)}
                      style={{
                        padding: "0.5rem 0.75rem",
                        border: "1px solid #fecaca",
                        borderRadius: "0.375rem",
                        background: "rgba(254, 202, 202, 0.1)",
                        cursor: "pointer",
                        fontSize: "0.75rem",
                        color: "#dc2626",
                      }}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* List View */}
        {viewMode === "list" && (
          <div
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                style={{
                  padding: "1.5rem",
                  borderRadius: "0.75rem",
                  border: "1px solid #e5e7eb",
                  background: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "1rem",
                }}
              >
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontWeight: "600", marginBottom: "0.25rem" }}>
                    {project.name}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.875rem",
                      color: "#666",
                      marginBottom: "0.25rem",
                    }}
                  >
                    {project.description}
                  </p>
                  <p style={{ fontSize: "0.75rem", color: "#999" }}>
                    Updated {project.updated}
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: "0.5rem",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.75rem",
                      padding: "0.25rem 0.75rem",
                      borderRadius: "9999px",
                      background:
                        project.status === "published"
                          ? "rgba(34, 197, 94, 0.1)"
                          : "rgba(234, 179, 8, 0.1)",
                      color:
                        project.status === "published" ? "#22c55e" : "#eab308",
                      fontWeight: "500",
                    }}
                  >
                    {project.status}
                  </span>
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
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </a>
                  <button
                    onClick={() => {
                      const newStatus =
                        project.status === "draft" ? "published" : "draft";
                      updateProjectStatus(project.id, newStatus);
                    }}
                    style={{
                      padding: "0.5rem 0.75rem",
                      border: "1px solid #e5e7eb",
                      borderRadius: "0.375rem",
                      background: "#fff",
                      cursor: "pointer",
                      fontSize: "0.75rem",
                    }}
                  >
                    {project.status === "draft" ? "📤" : "💾"}
                  </button>
                  <button
                    onClick={() => deleteProject(project.id)}
                    style={{
                      padding: "0.5rem 0.75rem",
                      border: "1px solid #fecaca",
                      borderRadius: "0.375rem",
                      background: "rgba(254, 202, 202, 0.1)",
                      cursor: "pointer",
                      fontSize: "0.75rem",
                      color: "#dc2626",
                    }}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div style={{ textAlign: "center", padding: "3rem" }}>
            <p
              style={{
                fontSize: "1.125rem",
                fontWeight: "600",
                marginBottom: "1rem",
              }}
            >
              No projects found
            </p>
            <p style={{ color: "#666", marginBottom: "2rem" }}>
              {searchQuery
                ? "Try a different search"
                : "Get started by creating a new project"}
            </p>
            {!searchQuery && (
              <button
                onClick={() => setShowNewProject(true)}
                style={{
                  padding: "0.75rem 1.5rem",
                  background: "#7c3aed",
                  color: "#fff",
                  border: "none",
                  borderRadius: "0.375rem",
                  cursor: "pointer",
                  fontSize: "1rem",
                  fontWeight: "500",
                }}
              >
                Create Project
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
