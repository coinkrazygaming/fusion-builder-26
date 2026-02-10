import { useState } from "react";
import {
  Grid3x3,
  Smartphone,
  Tablet,
  Monitor,
  MousePointer2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CanvasElement, ElementType } from "@/types/builder";
import { cn } from "@/lib/utils";

interface CanvasProps {
  elements: Record<string, CanvasElement>;
  rootElementIds: string[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onDrop: (type: ElementType, parentId?: string) => void;
}

type Breakpoint = "mobile" | "tablet" | "desktop";

export default function BuilderCanvas({
  elements,
  rootElementIds,
  selectedId,
  onSelect,
  onDrop,
}: CanvasProps) {
  const [breakpoint, setBreakpoint] = useState<Breakpoint>("desktop");

  const getCanvasWidth = () => {
    switch (breakpoint) {
      case "mobile":
        return "w-[375px]";
      case "tablet":
        return "w-[768px]";
      case "desktop":
        return "w-full max-w-[1200px]";
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e: React.DragEvent, parentId?: string) => {
    e.preventDefault();
    e.stopPropagation();
    const type = e.dataTransfer.getData("componentType") as ElementType;
    if (type) {
      onDrop(type, parentId);
    }
  };

  const renderElement = (id: string) => {
    const element = elements[id];
    if (!element) return null;

    const isSelected = selectedId === id;
    const { properties } = element;

    const style: React.CSSProperties = {
      color: properties.color,
      fontSize: properties.fontSize,
      fontWeight: properties.fontWeight,
      backgroundColor: properties.backgroundColor,
      padding: properties.padding,
      borderRadius: properties.borderRadius,
      border: properties.border,
      boxShadow: properties.boxShadow,
      opacity: properties.opacity,
      width: properties.width,
      height: properties.height,
      display: properties.display,
      flexDirection: properties.flexDirection,
      alignItems: properties.alignItems,
      justifyContent: properties.justifyContent,
      gap: properties.gap,
      margin: properties.margin,
      textAlign: properties.textAlign,
      cursor: "pointer",
      position: "relative",
      minHeight:
        element.type === "container" || element.type === "card"
          ? "100px"
          : "auto",
      boxSizing: "border-box",
    };

    const handleClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      onSelect(id);
    };

    const commonClasses = cn(
      "relative group transition-all duration-200",
      isSelected && "outline outline-2 outline-primary outline-offset-2 z-10",
      !isSelected &&
        "hover:outline hover:outline-1 hover:outline-primary/50 hover:outline-offset-1",
    );

    const content = () => {
      switch (element.type) {
        case "text":
          return <div style={style}>{properties.text || "Text Element"}</div>;
        case "button":
          return (
            <button
              style={style}
              className="font-semibold shadow-sm active:scale-95 transition-transform"
            >
              {properties.text || "Button"}
            </button>
          );
        case "input":
          return (
            <input
              type="text"
              placeholder={properties.placeholder || "Enter text..."}
              style={style}
              className="border border-input focus:outline-none focus:ring-1 focus:ring-primary"
              readOnly
            />
          );
        case "image":
          return (
            <div
              style={{
                ...style,
                backgroundImage: properties.imageUrl
                  ? `url(${properties.imageUrl})`
                  : "none",
                backgroundSize: "cover",
                backgroundPosition: "center",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: !properties.imageUrl ? "#f3f4f6" : undefined,
              }}
            >
              {!properties.imageUrl && (
                <div className="flex flex-col items-center gap-2 text-muted-foreground/50">
                  <Grid3x3 className="w-8 h-8" />
                  <span className="text-xs">Image Placeholder</span>
                </div>
              )}
            </div>
          );
        case "container":
        case "card":
          return (
            <div
              style={style}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, id)}
              className={cn(
                element.type === "card" &&
                  "shadow-md bg-card border border-border",
                "min-h-[100px]",
              )}
            >
              {element.children?.map((childId) => renderElement(childId))}
              {(!element.children || element.children.length === 0) && (
                <div className="absolute inset-0 flex items-center justify-center border-2 border-dashed border-muted-foreground/10 rounded-lg pointer-events-none">
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground/30 font-semibold">
                    Drop components here
                  </span>
                </div>
              )}
            </div>
          );
        default:
          return null;
      }
    };

    return (
      <div key={id} onClick={handleClick} className={commonClasses}>
        {content()}
        {isSelected && (
          <div className="absolute -top-6 left-0 bg-primary text-primary-foreground text-[10px] px-2 py-0.5 rounded shadow-sm flex items-center gap-1 font-medium z-20">
            <MousePointer2 className="w-2 h-2" />
            {element.label}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-muted/20">
      {/* Canvas Controls */}
      <div className="border-b border-border bg-background/80 backdrop-blur-sm px-4 py-2 flex items-center justify-between z-10">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Grid3x3 className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold tracking-tight">CANVAS</span>
          </div>
          <div className="h-4 w-[1px] bg-border" />
          <div className="flex items-center gap-1">
            <Button
              variant={breakpoint === "mobile" ? "default" : "ghost"}
              size="icon"
              className="h-8 w-8"
              onClick={() => setBreakpoint("mobile")}
            >
              <Smartphone className="w-4 h-4" />
            </Button>
            <Button
              variant={breakpoint === "tablet" ? "default" : "ghost"}
              size="icon"
              className="h-8 w-8"
              onClick={() => setBreakpoint("tablet")}
            >
              <Tablet className="w-4 h-4" />
            </Button>
            <Button
              variant={breakpoint === "desktop" ? "default" : "ghost"}
              size="icon"
              className="h-8 w-8"
              onClick={() => setBreakpoint("desktop")}
            >
              <Monitor className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest bg-muted px-2 py-1 rounded">
            {breakpoint}
          </span>
        </div>
      </div>

      {/* Canvas Area */}
      <div
        className="flex-1 overflow-auto flex items-start justify-center p-12 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px]"
        onClick={() => onSelect(null)}
        onDragOver={handleDragOver}
        onDrop={(e) => handleDrop(e)}
      >
        <div
          className={cn(
            getCanvasWidth(),
            "min-h-full rounded-xl border border-border bg-background shadow-2xl relative transition-all duration-300 p-8",
            rootElementIds.length === 0 &&
              "flex items-center justify-center border-dashed border-2 border-primary/20",
          )}
        >
          {rootElementIds.length === 0 ? (
            <div className="text-center p-12 pointer-events-none">
              <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center mx-auto mb-6">
                <Grid3x3 className="w-8 h-8 text-primary/40" />
              </div>
              <h3 className="font-bold text-xl mb-2 text-foreground">
                Start Building
              </h3>
              <p className="text-sm text-muted-foreground max-w-[240px] mx-auto leading-relaxed">
                Drag components from the sidebar or click to add them to your
                canvas.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {rootElementIds.map((id) => renderElement(id))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
