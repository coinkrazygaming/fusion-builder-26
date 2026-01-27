import { useState } from 'react';
import { 
  Menu, 
  X, 
  Code2, 
  Palette, 
  Settings, 
  Save, 
  Download,
  MessageSquare,
  Eye,
  Maximize2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import BuilderSidebar from '@/components/builder/Sidebar';
import BuilderCanvas from '@/components/builder/Canvas';
import BuilderProperties from '@/components/builder/Properties';
import BuilderCopilot from '@/components/builder/Copilot';

export default function Builder() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [propertiesOpen, setPropertiesOpen] = useState(true);
  const [copilotOpen, setCopilotOpen] = useState(true);
  const [previewMode, setPreviewMode] = useState(false);
  const [projectName, setProjectName] = useState('My Awesome App');

  return (
    <div className="h-screen flex flex-col bg-background text-foreground">
      {/* Top Bar */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4 flex-1">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-muted rounded-lg transition"
          >
            {sidebarOpen ? (
              <Menu className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>

          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Code2 className="w-4 h-4 text-primary-foreground" />
            </div>
          </div>

          <Input
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="max-w-xs"
            placeholder="Project name..."
          />
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={previewMode ? "default" : "outline"}
            size="sm"
            className="gap-2"
            onClick={() => setPreviewMode(!previewMode)}
          >
            <Eye className="w-4 h-4" />
            {previewMode ? 'Edit' : 'Preview'}
          </Button>

          <Button variant="outline" size="sm" className="gap-2">
            <Save className="w-4 h-4" />
            Save
          </Button>

          <Button variant="outline" size="sm" className="gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Components */}
        {sidebarOpen && (
          <div className="w-64 border-r border-border bg-card/30 overflow-y-auto">
            <BuilderSidebar />
          </div>
        )}

        {/* Center Canvas */}
        <div className="flex-1 overflow-hidden flex flex-col">
          {previewMode ? (
            <BuilderCanvas isPreview={true} />
          ) : (
            <BuilderCanvas isPreview={false} />
          )}
        </div>

        {/* Right Panel - Properties & Copilot */}
        {propertiesOpen && (
          <div className="w-80 border-l border-border bg-card/30 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto border-b border-border">
              <BuilderProperties />
            </div>
            {copilotOpen && (
              <div className="h-64 overflow-y-auto border-t border-border bg-background/50">
                <BuilderCopilot />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
