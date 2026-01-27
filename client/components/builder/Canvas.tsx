import { useState } from "react";
import { Grid3x3, Smartphone, Tablet, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CanvasProps {
  isPreview: boolean;
}

type Breakpoint = "mobile" | "tablet" | "desktop";

export default function BuilderCanvas({ isPreview }: CanvasProps) {
  const [breakpoint, setBreakpoint] = useState<Breakpoint>("desktop");
  const [selectedElement, setSelectedElement] = useState<string | null>(null);

  const getCanvasWidth = () => {
    switch (breakpoint) {
      case "mobile":
        return "w-96";
      case "tablet":
        return "w-2xl";
      case "desktop":
        return "w-full";
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-muted/30">
      {/* Canvas Controls */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Grid3x3 className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium">Canvas</span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={breakpoint === "mobile" ? "default" : "outline"}
            size="sm"
            onClick={() => setBreakpoint("mobile")}
            className="gap-2"
          >
            <Smartphone className="w-4 h-4" />
            <span className="hidden sm:inline">Mobile</span>
          </Button>
          <Button
            variant={breakpoint === "tablet" ? "default" : "outline"}
            size="sm"
            onClick={() => setBreakpoint("tablet")}
            className="gap-2"
          >
            <Tablet className="w-4 h-4" />
            <span className="hidden sm:inline">Tablet</span>
          </Button>
          <Button
            variant={breakpoint === "desktop" ? "default" : "outline"}
            size="sm"
            onClick={() => setBreakpoint("desktop")}
            className="gap-2"
          >
            <Monitor className="w-4 h-4" />
            <span className="hidden sm:inline">Desktop</span>
          </Button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 overflow-auto flex items-center justify-center p-8">
        <div
          className={`${getCanvasWidth()} aspect-video rounded-xl border-2 border-dashed border-border bg-background shadow-xl relative`}
        >
          <div className="absolute inset-0 flex items-center justify-center text-center p-8">
            <div>
              <Grid3x3 className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-30" />
              <h3 className="font-semibold text-muted-foreground mb-2">
                Empty Canvas
              </h3>
              <p className="text-sm text-muted-foreground">
                {isPreview
                  ? "Drag components from the sidebar to get started"
                  : "Drag components here to design your app"}
              </p>
            </div>
          </div>

          {/* Grid Background */}
          <div
            className="absolute inset-0 opacity-5 pointer-events-none rounded-xl"
            style={{
              backgroundImage:
                "linear-gradient(0deg, transparent 24%, rgba(0,0,0,.05) 25%, rgba(0,0,0,.05) 26%, transparent 27%, transparent 74%, rgba(0,0,0,.05) 75%, rgba(0,0,0,.05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0,0,0,.05) 25%, rgba(0,0,0,.05) 26%, transparent 27%, transparent 74%, rgba(0,0,0,.05) 75%, rgba(0,0,0,.05) 76%, transparent 77%, transparent)",
              backgroundSize: "50px 50px",
            }}
          />
        </div>
      </div>
    </div>
  );
}
