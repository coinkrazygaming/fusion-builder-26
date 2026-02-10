import {
  Search,
  Layers2,
  Type,
  Button as ButtonIcon,
  Image as ImageIcon,
  Square,
  MousePointer2,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CanvasElement, ElementType } from "@/types/builder";
import { cn } from "@/lib/utils";

const COMPONENTS: { id: ElementType; name: string; icon: any }[] = [
  { id: "text", name: "Text", icon: Type },
  { id: "button", name: "Button", icon: ButtonIcon },
  { id: "input", name: "Input", icon: Square },
  { id: "image", name: "Image", icon: ImageIcon },
  { id: "container", name: "Container", icon: Layers2 },
  { id: "card", name: "Card", icon: Square },
];

interface BuilderSidebarProps {
  elements: Record<string, CanvasElement>;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onAddElement: (type: ElementType) => void;
}

export default function BuilderSidebar({
  elements,
  selectedId,
  onSelect,
  onAddElement,
}: BuilderSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleDragStart = (e: React.DragEvent, type: ElementType) => {
    e.dataTransfer.setData("componentType", type);
  };

  const filteredComponents = COMPONENTS.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const elementList = Object.values(elements);

  return (
    <div className="flex flex-col h-full bg-background border-r border-border">
      <Tabs defaultValue="components" className="flex-1 flex flex-col">
        <TabsList className="grid w-full grid-cols-2 p-1 bg-muted/50">
          <TabsTrigger value="components" className="text-xs">
            Components
          </TabsTrigger>
          <TabsTrigger value="layers" className="text-xs">
            Layers
          </TabsTrigger>
        </TabsList>

        <TabsContent
          value="components"
          className="flex-1 overflow-y-auto p-4 space-y-4"
        >
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search components..."
              className="pl-8 h-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            {filteredComponents.map((component) => {
              const Icon = component.icon;
              return (
                <div
                  key={component.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, component.id)}
                  onClick={() => onAddElement(component.id)}
                  className="p-3 rounded-lg border border-border bg-card hover:border-primary/50 hover:bg-accent cursor-pointer transition flex flex-col items-center justify-center gap-2 text-xs font-medium group"
                >
                  <div className="w-8 h-8 rounded-md bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <Icon className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                  </div>
                  {component.name}
                </div>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="layers" className="flex-1 overflow-y-auto p-2">
          <div className="space-y-1">
            {elementList.length === 0 ? (
              <p className="text-xs text-center text-muted-foreground py-8">
                No elements on canvas
              </p>
            ) : (
              elementList.map((el) => (
                <div
                  key={el.id}
                  onClick={() => onSelect(el.id)}
                  className={cn(
                    "px-3 py-2 rounded-md text-xs flex items-center gap-2 cursor-pointer transition-colors",
                    selectedId === el.id
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted"
                  )}
                >
                  <MousePointer2 className="w-3 h-3" />
                  {el.label}
                  <span className="ml-auto text-[10px] opacity-50">
                    {el.type}
                  </span>
                </div>
              ))
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
