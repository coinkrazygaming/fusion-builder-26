import { useState, useCallback, useEffect } from "react";
import {
  Play,
  Save,
  ChevronLeft,
  Download,
  Share2,
  Undo2,
  Redo2,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import BuilderSidebar from "@/components/builder/Sidebar";
import BuilderCanvas from "@/components/builder/Canvas";
import BuilderProperties from "@/components/builder/Properties";
import BuilderCopilot from "@/components/builder/Copilot";
import { CanvasElement, ElementType, ElementProperties } from "@/types/builder";
import { cn } from "@/lib/utils";

export default function Builder() {
  const { toast } = useToast();
  const [elements, setElements] = useState<Record<string, CanvasElement>>({});
  const [rootElementIds, setRootElementIds] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isPreview, setIsPreview] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("builder-state");
    if (saved) {
      try {
        const { elements, rootElementIds } = JSON.parse(saved);
        setElements(elements || {});
        setRootElementIds(rootElementIds || []);
      } catch (e) {
        console.error("Failed to load state", e);
      }
    }
  }, []);

  const saveState = useCallback(async () => {
    const state = { elements, rootElementIds };
    localStorage.setItem("builder-state", JSON.stringify(state));

    // In a real app, we'd know the project ID from the URL
    // For now we'll just show the toast
    toast({
      title: "Progress saved",
      description: "Your changes have been saved to local storage.",
    });

    // Attempt to sync to a dummy project ID "default" on server
    try {
      await fetch("/api/projects/default", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data: state,
          updated: new Date().toLocaleDateString(),
        }),
      });
    } catch (e) {
      console.warn("Server sync failed, but local save succeeded.");
    }
  }, [elements, rootElementIds, toast]);

  const addElement = useCallback((type: ElementType, parentId?: string) => {
    const id = Math.random().toString(36).substring(2, 9);

    const defaultProperties: Record<ElementType, ElementProperties> = {
      text: {
        text: "New Text Element",
        fontSize: "16px",
        color: "#000000",
        padding: "8px",
      },
      button: {
        text: "Click Me",
        backgroundColor: "#7c3aed",
        color: "#ffffff",
        padding: "10px 20px",
        borderRadius: "8px",
      },
      input: {
        placeholder: "Enter text...",
        padding: "10px",
        borderRadius: "6px",
        border: "1px solid #e5e7eb",
        width: "100%",
      },
      image: { width: "100%", height: "200px", borderRadius: "8px" },
      container: {
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        backgroundColor: "#f9fafb",
        borderRadius: "12px",
        border: "1px dashed #e5e7eb",
      },
      card: {
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        backgroundColor: "#ffffff",
        borderRadius: "16px",
        boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
        border: "1px solid #f3f4f6",
      },
    };

    const newElement: CanvasElement = {
      id,
      type,
      label: type.charAt(0).toUpperCase() + type.slice(1),
      properties: defaultProperties[type],
      parentId,
    };

    setElements((prev) => ({ ...prev, [id]: newElement }));

    if (parentId) {
      setElements((prev) => {
        const parent = prev[parentId];
        return {
          ...prev,
          [parentId]: {
            ...parent,
            children: [...(parent.children || []), id],
          },
        };
      });
    } else {
      setRootElementIds((prev) => [...prev, id]);
    }

    setSelectedId(id);
  }, []);

  const updateElement = useCallback(
    (id: string, updates: Partial<CanvasElement>) => {
      setElements((prev) => ({
        ...prev,
        [id]: { ...prev[id], ...updates },
      }));
    },
    [],
  );

  const deleteElement = useCallback(
    (id: string) => {
      setElements((prev) => {
        const newElements = { ...prev };
        const element = newElements[id];

        // Remove from parent's children
        if (element.parentId) {
          const parent = newElements[element.parentId];
          newElements[element.parentId] = {
            ...parent,
            children: parent.children?.filter((childId) => childId !== id),
          };
        } else {
          setRootElementIds((prevIds) =>
            prevIds.filter((prevId) => prevId !== id),
          );
        }

        // Recursively delete children
        const deleteRecursive = (targetId: string) => {
          const target = newElements[targetId];
          target.children?.forEach((childId) => deleteRecursive(childId));
          delete newElements[targetId];
        };

        deleteRecursive(id);
        return newElements;
      });

      if (selectedId === id) setSelectedId(null);
    },
    [selectedId],
  );

  const reorderElement = useCallback(
    (id: string, direction: "up" | "down") => {
      setElements((prev) => {
        const element = prev[id];
        if (!element) return prev;

        let siblings: string[] = [];
        if (element.parentId) {
          siblings = prev[element.parentId].children || [];
        } else {
          siblings = rootElementIds;
        }

        const index = siblings.indexOf(id);
        if (index === -1) return prev;

        const newSiblings = [...siblings];
        const newIndex = direction === "up" ? index - 1 : index + 1;

        if (newIndex < 0 || newIndex >= siblings.length) return prev;

        [newSiblings[index], newSiblings[newIndex]] = [
          newSiblings[newIndex],
          newSiblings[index],
        ];

        if (element.parentId) {
          return {
            ...prev,
            [element.parentId]: {
              ...prev[element.parentId],
              children: newSiblings,
            },
          };
        } else {
          setRootElementIds(newSiblings);
          return prev;
        }
      });
    },
    [rootElementIds],
  );

  const handleCopilotCommand = useCallback(
    (command: string) => {
      if (command.includes("add")) {
        if (command.includes("button")) addElement("button");
        else if (command.includes("text")) addElement("text");
        else if (command.includes("input")) addElement("input");
        else if (command.includes("card")) addElement("card");
        else if (command.includes("container")) addElement("container");
        else if (command.includes("image")) addElement("image");
      } else if (command.includes("color") && selectedId) {
        if (command.includes("blue"))
          updateElement(selectedId, {
            properties: {
              ...elements[selectedId].properties,
              backgroundColor: "#3b82f6",
            },
          });
        else if (command.includes("red"))
          updateElement(selectedId, {
            properties: {
              ...elements[selectedId].properties,
              backgroundColor: "#ef4444",
            },
          });
        else if (command.includes("green"))
          updateElement(selectedId, {
            properties: {
              ...elements[selectedId].properties,
              backgroundColor: "#22c55e",
            },
          });
      } else if (command.includes("delete") && selectedId) {
        deleteElement(selectedId);
      }
    },
    [addElement, deleteElement, elements, selectedId, updateElement],
  );

  const selectedElement = selectedId ? elements[selectedId] : null;

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden text-foreground">
      {/* Navbar */}
      <header className="h-14 border-b border-border flex items-center justify-between px-4 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full">
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <div className="h-6 w-[1px] bg-border mx-1" />
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight">
              Project Delta
            </span>
            <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">
              Draft • Saved
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center bg-muted/50 rounded-lg p-1 mr-2">
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-md">
              <Undo2 className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-md">
              <Redo2 className="h-4 w-4" />
            </Button>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="h-9 gap-2 px-4 shadow-sm"
            onClick={() => setIsPreview(!isPreview)}
          >
            <Play
              className={cn(
                "h-3.5 w-3.5 fill-current",
                isPreview && "text-primary",
              )}
            />
            {isPreview ? "Exit Preview" : "Preview"}
          </Button>
          <Button
            size="sm"
            className="h-9 gap-2 px-4 shadow-lg shadow-primary/20"
            onClick={saveState}
          >
            <Save className="h-3.5 w-3.5" />
            Save Changes
          </Button>
          <div className="h-6 w-[1px] bg-border mx-2" />
          <Button variant="ghost" size="icon" className="h-9 w-9">
            <Share2 className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-9 w-9">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        {!isPreview && (
          <aside className="w-72 flex-shrink-0 flex flex-col border-r border-border">
            <BuilderSidebar
              elements={elements}
              selectedId={selectedId}
              onSelect={setSelectedId}
              onAddElement={(type) => addElement(type)}
              onDeleteElement={deleteElement}
              onReorder={reorderElement}
            />
          </aside>
        )}

        {/* Main Canvas */}
        <section className="flex-1 flex flex-col relative overflow-hidden">
          <BuilderCanvas
            elements={elements}
            rootElementIds={rootElementIds}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onDrop={addElement}
          />
        </section>

        {/* Right Panel */}
        {!isPreview && (
          <aside className="w-80 flex-shrink-0 flex flex-col border-l border-border">
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="flex-1 flex flex-col overflow-hidden min-h-[50%] border-b border-border">
                <BuilderProperties
                  selectedElement={selectedElement}
                  onUpdate={updateElement}
                  onDelete={deleteElement}
                />
              </div>
              <div className="flex-1 flex flex-col overflow-hidden min-h-[40%]">
                <BuilderCopilot onCommand={handleCopilotCommand} />
              </div>
            </div>
          </aside>
        )}
      </main>
    </div>
  );
}
