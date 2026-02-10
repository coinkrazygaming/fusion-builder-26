import { useState, useEffect } from "react";
import {
  Plus,
  Search,
  LayoutGrid,
  List as ListIcon,
  MoreVertical,
  Trash2,
  ExternalLink,
  Clock,
  Rocket,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Project {
  id: string;
  name: string;
  description: string;
  created: string;
  updated: string;
  status: "draft" | "published";
  gradient: string;
}

const GRADIENTS = [
  "from-indigo-500 via-purple-500 to-pink-500",
  "from-emerald-500 to-teal-600",
  "from-blue-500 to-cyan-500",
  "from-orange-500 to-yellow-500",
  "from-rose-500 to-pink-600",
];

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newProject, setNewProject] = useState({ name: "", description: "" });

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) {
          setProjects(data);
        } else {
          // Fallback to localStorage if server is empty
          const saved = localStorage.getItem("fusion_projects");
          if (saved) {
            const parsed = JSON.parse(saved);
            setProjects(parsed);
            // Sync to server
            parsed.forEach((p: Project) => {
              fetch("/api/projects", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(p),
              });
            });
          }
        }
      })
      .catch((err) => console.error("Failed to fetch projects", err));
  }, []);

  const saveProjects = (updatedProjects: Project[]) => {
    setProjects(updatedProjects);
    localStorage.setItem("fusion_projects", JSON.stringify(updatedProjects));
  };

  const createProject = async () => {
    if (!newProject.name.trim()) return;

    const project: Project = {
      id: Date.now().toString(),
      name: newProject.name,
      description: newProject.description,
      created: new Date().toLocaleDateString(),
      updated: new Date().toLocaleDateString(),
      status: "draft",
      gradient: GRADIENTS[Math.floor(Math.random() * GRADIENTS.length)],
    };

    const updated = [...projects, project];
    saveProjects(updated);

    try {
      await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(project),
      });
    } catch (e) {
      console.error("Failed to save to server", e);
    }

    setNewProject({ name: "", description: "" });
    setIsCreateDialogOpen(false);
  };

  const deleteProject = async (id: string) => {
    const updated = projects.filter((p) => p.id !== id);
    saveProjects(updated);
    try {
      await fetch(`/api/projects/${id}`, { method: "DELETE" });
    } catch (e) {
      console.error("Failed to delete from server", e);
    }
  };

  const filteredProjects = projects.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/20">
              F
            </div>
            <span className="text-xl font-bold tracking-tight">Fusion</span>
          </div>
          <nav className="flex items-center gap-6">
            <a
              href="/"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              Home
            </a>
            <Dialog
              open={isCreateDialogOpen}
              onOpenChange={setIsCreateDialogOpen}
            >
              <DialogTrigger asChild>
                <Button size="sm" className="gap-2 shadow-lg shadow-primary/20">
                  <Plus className="h-4 w-4" />
                  New Project
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Create Project</DialogTitle>
                  <DialogDescription>
                    Give your project a name and description to get started.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Project Name</Label>
                    <Input
                      id="name"
                      placeholder="e.g. My Awesome App"
                      value={newProject.name}
                      onChange={(e) =>
                        setNewProject({ ...newProject, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="What are you building?"
                      value={newProject.description}
                      onChange={(e) =>
                        setNewProject({
                          ...newProject,
                          description: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    variant="outline"
                    onClick={() => setIsCreateDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button onClick={createProject}>Create Project</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </nav>
        </div>
      </header>

      <main className="container py-10">
        <div className="flex flex-col gap-8">
          {/* Hero section */}
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-2">
              Projects
            </h1>
            <p className="text-muted-foreground text-lg">
              Manage and build your AI-powered applications.
            </p>
          </div>

          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-background p-4 rounded-xl border shadow-sm">
            <div className="relative w-full sm:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search projects..."
                className="pl-10 bg-muted/50 border-none focus-visible:ring-primary/20"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center bg-muted/50 p-1 rounded-lg">
              <Button
                variant={viewMode === "grid" ? "background" : "ghost"}
                size="sm"
                className={viewMode === "grid" ? "bg-background shadow-sm" : ""}
                onClick={() => setViewMode("grid")}
              >
                <LayoutGrid className="h-4 w-4 mr-2" />
                Grid
              </Button>
              <Button
                variant={viewMode === "list" ? "background" : "ghost"}
                size="sm"
                className={viewMode === "list" ? "bg-background shadow-sm" : ""}
                onClick={() => setViewMode("list")}
              >
                <ListIcon className="h-4 w-4 mr-2" />
                List
              </Button>
            </div>
          </div>

          {/* Project Content */}
          {filteredProjects.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center bg-background rounded-3xl border border-dashed">
              <div className="w-20 h-20 rounded-full bg-primary/5 flex items-center justify-center mb-6">
                <Rocket className="w-10 h-10 text-primary/40" />
              </div>
              <h3 className="text-2xl font-bold mb-2">No projects found</h3>
              <p className="text-muted-foreground max-w-sm mb-8">
                {searchQuery
                  ? "We couldn't find any projects matching your search."
                  : "Start by creating your first project and bring your ideas to life."}
              </p>
              {!searchQuery && (
                <Button
                  onClick={() => setIsCreateDialogOpen(true)}
                  size="lg"
                  className="rounded-full px-8"
                >
                  Create First Project
                </Button>
              )}
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <Card
                  key={project.id}
                  className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 bg-background/50 backdrop-blur-sm"
                >
                  <div
                    className={`h-32 bg-gradient-to-br ${project.gradient} transition-transform group-hover:scale-105 duration-500`}
                  />
                  <CardHeader className="relative pb-0">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <CardTitle className="text-xl group-hover:text-primary transition-colors">
                          {project.name}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-1.5 text-xs">
                          <Clock className="w-3 h-3" />
                          Updated {project.updated}
                        </CardDescription>
                      </div>
                      <Badge
                        variant={
                          project.status === "published"
                            ? "default"
                            : "secondary"
                        }
                        className="capitalize"
                      >
                        {project.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-4 pb-6">
                    <p className="text-sm text-muted-foreground line-clamp-2 min-h-[40px]">
                      {project.description || "No description provided."}
                    </p>
                  </CardContent>
                  <CardFooter className="pt-0 flex gap-2">
                    <Button asChild className="flex-1 rounded-lg">
                      <a href="/builder">Edit Project</a>
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="outline"
                          size="icon"
                          className="rounded-lg"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="gap-2">
                          <ExternalLink className="h-4 w-4" />
                          View Live
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="gap-2 text-destructive focus:text-destructive"
                          onClick={() => deleteProject(project.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                          Delete Project
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </CardFooter>
                </Card>
              ))}
              <button
                onClick={() => setIsCreateDialogOpen(true)}
                className="group relative flex flex-col items-center justify-center p-12 rounded-3xl border-2 border-dashed border-muted hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 min-h-[300px]"
              >
                <div className="w-12 h-12 rounded-full bg-muted group-hover:bg-primary/10 flex items-center justify-center mb-4 transition-colors">
                  <Plus className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <h3 className="font-semibold text-muted-foreground group-hover:text-primary transition-colors">
                  Create New Project
                </h3>
              </button>
            </div>
          ) : (
            <div className="bg-background rounded-2xl border shadow-sm overflow-hidden">
              <div className="divide-y">
                {filteredProjects.map((project) => (
                  <div
                    key={project.id}
                    className="p-4 flex items-center justify-between hover:bg-muted/30 transition-colors group"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.gradient} shadow-inner flex-shrink-0`}
                      />
                      <div>
                        <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
                          {project.name}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {project.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="hidden md:flex flex-col items-end mr-4">
                        <Badge
                          variant={
                            project.status === "published"
                              ? "default"
                              : "secondary"
                          }
                          className="mb-1"
                        >
                          {project.status}
                        </Badge>
                        <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">
                          Updated {project.updated}
                        </span>
                      </div>
                      <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className="rounded-lg"
                      >
                        <a href="/builder">Edit</a>
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => deleteProject(project.id)}
                            className="text-destructive"
                          >
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
