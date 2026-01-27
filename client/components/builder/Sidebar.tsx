import {
  Search,
  Layers2,
  Type,
  Button as ButtonIcon,
  Image as ImageIcon,
  Square,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const COMPONENTS = [
  { id: "text", name: "Text", icon: Type },
  { id: "button", name: "Button", icon: ButtonIcon },
  { id: "input", name: "Input", icon: Square },
  { id: "image", name: "Image", icon: ImageIcon },
  { id: "container", name: "Container", icon: Layers2 },
  { id: "card", name: "Card", icon: Square },
];

export default function BuilderSidebar() {
  const handleDragStart = (
    e: React.DragEvent,
    component: (typeof COMPONENTS)[0],
  ) => {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("component", JSON.stringify(component));
  };

  return (
    <div className="p-4 flex flex-col h-full">
      <h3 className="font-semibold text-sm mb-4">Components</h3>

      <Tabs defaultValue="basic" className="flex-1 flex flex-col">
        <TabsList className="grid w-full grid-cols-2 mb-4">
          <TabsTrigger value="basic" className="text-xs">
            Basic
          </TabsTrigger>
          <TabsTrigger value="advanced" className="text-xs">
            Advanced
          </TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="flex-1 overflow-y-auto space-y-2">
          {COMPONENTS.map((component) => {
            const Icon = component.icon;
            return (
              <div
                key={component.id}
                draggable
                onDragStart={(e) => handleDragStart(e, component)}
                className="p-3 rounded-lg border border-border bg-background hover:border-primary/50 hover:bg-card cursor-move transition flex items-center gap-2 text-sm"
              >
                <Icon className="w-4 h-4 text-muted-foreground" />
                {component.name}
              </div>
            );
          })}
        </TabsContent>

        <TabsContent
          value="advanced"
          className="flex-1 overflow-y-auto space-y-2"
        >
          <div className="p-3 rounded-lg border border-border bg-background text-sm text-muted-foreground">
            Advanced components coming soon
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
