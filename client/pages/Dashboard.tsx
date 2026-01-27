import { useState } from 'react';
import { Plus, Grid, List, Search, MoreVertical, Trash2, Share2, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface Project {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  created: string;
  updated: string;
  status: 'draft' | 'published';
}

const SAMPLE_PROJECTS: Project[] = [
  {
    id: '1',
    name: 'SaaS Dashboard',
    description: 'A complete analytics dashboard with auth and billing',
    thumbnail: 'bg-gradient-to-br from-blue-400 to-blue-600',
    created: '2024-01-15',
    updated: '2024-01-20',
    status: 'published',
  },
  {
    id: '2',
    name: 'E-commerce Store',
    description: 'Full-featured online store with Stripe integration',
    thumbnail: 'bg-gradient-to-br from-green-400 to-green-600',
    created: '2024-01-10',
    updated: '2024-01-18',
    status: 'published',
  },
  {
    id: '3',
    name: 'Blog Platform',
    description: 'Modern blogging platform with CMS',
    thumbnail: 'bg-gradient-to-br from-purple-400 to-purple-600',
    created: '2024-01-05',
    updated: '2024-01-19',
    status: 'draft',
  },
];

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>(SAMPLE_PROJECTS);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Bar */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold">Fusion</h1>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="outline" size="sm">Home</Button>
            </Link>
            <Link to="/builder">
              <Button size="sm" className="gap-2">
                <Plus className="w-4 h-4" />
                New Project
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-4">Projects</h2>
          <p className="text-muted-foreground">Manage and create your AI-powered applications</p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 items-start sm:items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('grid')}
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('list')}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Projects Grid */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* New Project Card */}
            <Link to="/builder">
              <div className="p-6 rounded-xl border-2 border-dashed border-border hover:border-primary transition bg-card/30 flex items-center justify-center min-h-96 cursor-pointer">
                <div className="text-center">
                  <Plus className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <h3 className="font-semibold text-lg">Create New Project</h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    Start building your next app
                  </p>
                </div>
              </div>
            </Link>

            {/* Project Cards */}
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="rounded-xl border border-border bg-card overflow-hidden hover:border-primary/50 transition"
              >
                <div className={`h-40 ${project.thumbnail}`} />
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-lg">{project.name}</h3>
                      <p className="text-xs text-muted-foreground">{project.updated}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      project.status === 'published'
                        ? 'bg-green-500/10 text-green-600'
                        : 'bg-yellow-500/10 text-yellow-600'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">{project.description}</p>
                  <div className="flex gap-2">
                    <Link to="/builder" className="flex-1">
                      <Button variant="default" size="sm" className="w-full">
                        Edit
                      </Button>
                    </Link>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="gap-2 cursor-pointer">
                          <Share2 className="w-4 h-4" />
                          Share
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="gap-2 cursor-pointer text-destructive"
                          onClick={() => setProjects(projects.filter((p) => p.id !== project.id))}
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="p-4 rounded-lg border border-border bg-card hover:border-primary/50 transition flex items-center justify-between group"
              >
                <div className="flex-1">
                  <h3 className="font-semibold">{project.name}</h3>
                  <p className="text-sm text-muted-foreground">{project.description}</p>
                  <p className="text-xs text-muted-foreground mt-1">Updated {project.updated}</p>
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition">
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    project.status === 'published'
                      ? 'bg-green-500/10 text-green-600'
                      : 'bg-yellow-500/10 text-yellow-600'
                  }`}>
                    {project.status}
                  </span>
                  <Link to="/builder">
                    <Button variant="outline" size="sm">Edit</Button>
                  </Link>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem className="gap-2 cursor-pointer">
                        <Share2 className="w-4 h-4" />
                        Share
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="gap-2 cursor-pointer text-destructive"
                        onClick={() => setProjects(projects.filter((p) => p.id !== project.id))}
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <h3 className="font-semibold text-lg mb-2">No projects found</h3>
            <p className="text-muted-foreground mb-4">
              {searchQuery ? 'Try a different search' : 'Get started by creating a new project'}
            </p>
            <Link to="/builder">
              <Button className="gap-2">
                <Plus className="w-4 h-4" />
                Create Project
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
