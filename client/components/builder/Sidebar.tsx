import {
  Search,
  Layers2,
  Type,
  RectangleHorizontal as ButtonIcon,
  Image as ImageIcon,
  Square,
  MousePointer2,
  Trash2,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CanvasElement, ElementType } from "@/types/builder";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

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
  onDeleteElement: (id: string) => void;
  onReorder: (id: string, direction: "up" | "down") => void;
}

export default function BuilderSidebar({
  elements,
  selectedId,
  onSelect,
  onAddElement,
  onDeleteElement,
  onReorder,
}: BuilderSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleDragStart = (e: React.DragEvent, type: ElementType) => {
    e.dataTransfer.setData("componentType", type);
  };

  const filteredComponents = COMPONENTS.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const elementList = Object.values(elements);

  return (
    <div className="flex flex-col h-full bg-background border-r border-border">
      <Tabs defaultValue="components" className="flex-1 flex flex-col">
        <TabsList className="grid w-full grid-cols-2 p-1 bg-muted/50 rounded-none border-b border-border">
          <TabsTrigger
            value="components"
            className="text-[10px] font-bold uppercase tracking-tight data-[state=active]:bg-background"
          >
            Components
          </TabsTrigger>
          <TabsTrigger
            value="layers"
            className="text-[10px] font-bold uppercase tracking-tight data-[state=active]:bg-background"
          >
            Layers
          </TabsTrigger>
        </TabsList>

        <TabsContent
          value="components"
          className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-muted-foreground/10"
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              placeholder="Search components..."
              className="pl-9 h-9 bg-muted/30 border-none text-xs rounded-xl focus-visible:ring-primary/20"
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
                  className="p-3 rounded-2xl border border-border/50 bg-card hover:border-primary/50 hover:bg-primary/5 cursor-pointer transition-all duration-300 flex flex-col items-center justify-center gap-2 group active:scale-95 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground group-hover:text-primary">
                    {component.name}
                  </span>
                </div>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent
          value="layers"
          className="flex-1 overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-muted-foreground/10"
        >
          <div className="space-y-1">
            {elementList.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Layers2 className="w-8 h-8 text-muted-foreground/20 mb-3" />
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40">
                  Empty Canvas
                </p>
              </div>
            ) : (
              elementList.map((el) => (
                <div
                  key={el.id}
                  onClick={() => onSelect(el.id)}
                  className={cn(
                    "group px-3 py-2 rounded-xl text-xs flex items-center gap-2 cursor-pointer transition-all duration-200 border border-transparent",
                    selectedId === el.id
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 border-primary/20"
                      : "hover:bg-muted/50 text-foreground/70",
                  )}
                >
                  <MousePointer2
                    className={cn(
                      "w-3 h-3",
                      selectedId === el.id
                        ? "text-primary-foreground"
                        : "text-muted-foreground",
                    )}
                  />
                  <span className="font-medium truncate">{el.label}</span>

                  <div
                    className={cn(
                      "ml-auto flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity",
                      selectedId === el.id && "opacity-100",
                    )}
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-5 w-5 rounded-md hover:bg-black/10 text-inherit"
                      onClick={(e) => {
                        e.stopPropagation();
                        onReorder(el.id, "up");
                      }}
                    >
                      <ChevronUp className="w-3 h-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-5 w-5 rounded-md hover:bg-black/10 text-inherit"
                      onClick={(e) => {
                        e.stopPropagation();
                        onReorder(el.id, "down");
                      }}
                    >
                      <ChevronDown className="w-3 h-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-5 w-5 rounded-md hover:bg-destructive/20 text-inherit"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteElement(el.id);
                      }}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
