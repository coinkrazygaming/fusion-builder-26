import {
  Settings2,
  Trash2,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Type,
  Maximize2,
  Layers,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { CanvasElement, ElementProperties } from "@/types/builder";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

interface BuilderPropertiesProps {
  selectedElement: CanvasElement | null;
  onUpdate: (id: string, updates: Partial<CanvasElement>) => void;
  onDelete: (id: string) => void;
}

export default function BuilderProperties({
  selectedElement,
  onUpdate,
  onDelete,
}: BuilderPropertiesProps) {
  if (!selectedElement) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-background border-l border-border">
        <Settings2 className="w-12 h-12 text-muted-foreground opacity-20 mb-4" />
        <p className="text-sm text-muted-foreground">
          Select an element to view and edit its properties
        </p>
      </div>
    );
  }

  const updateProperty = (key: keyof ElementProperties, value: any) => {
    onUpdate(selectedElement.id, {
      properties: {
        ...selectedElement.properties,
        [key]: value,
      },
    });
  };

  const updateLabel = (value: string) => {
    onUpdate(selectedElement.id, { label: value });
  };

  return (
    <div className="flex flex-col h-full bg-background border-l border-border overflow-hidden">
      <div className="p-4 border-b border-border flex items-center justify-between bg-muted/30">
        <div className="flex items-center gap-2">
          <Settings2 className="w-4 h-4 text-primary" />
          <h3 className="font-bold text-xs uppercase tracking-wider text-foreground">
            Properties
          </h3>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={() => onDelete(selectedElement.id)}
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>

      <Tabs
        defaultValue="content"
        className="flex-1 flex flex-col overflow-hidden"
      >
        <TabsList className="grid w-full grid-cols-3 p-1 bg-muted/50 rounded-none border-b border-border">
          <TabsTrigger
            value="content"
            className="text-[10px] font-bold uppercase tracking-tight data-[state=active]:bg-background"
          >
            Content
          </TabsTrigger>
          <TabsTrigger
            value="design"
            className="text-[10px] font-bold uppercase tracking-tight data-[state=active]:bg-background"
          >
            Style
          </TabsTrigger>
          <TabsTrigger
            value="layout"
            className="text-[10px] font-bold uppercase tracking-tight data-[state=active]:bg-background"
          >
            Layout
          </TabsTrigger>
        </TabsList>

        <div className="flex-1 overflow-y-auto p-4 space-y-8 scrollbar-thin scrollbar-thumb-muted-foreground/10">
          <TabsContent value="content" className="space-y-6 mt-0">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Type className="w-3.5 h-3.5 text-muted-foreground" />
                <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest">
                  General
                </Label>
              </div>
              <div className="space-y-1.5">
                <Label
                  htmlFor="el-label"
                  className="text-[11px] font-medium text-muted-foreground"
                >
                  Element Name
                </Label>
                <Input
                  id="el-label"
                  value={selectedElement.label}
                  onChange={(e) => updateLabel(e.target.value)}
                  className="h-8 text-xs bg-muted/30 border-none focus-visible:ring-primary/30"
                />
              </div>
            </div>

            {(selectedElement.type === "text" ||
              selectedElement.type === "button") && (
              <div className="space-y-3">
                <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest">
                  Content
                </Label>
                <textarea
                  className="w-full p-3 rounded-xl border-none bg-muted/30 text-xs resize-none focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all min-h-[100px]"
                  value={selectedElement.properties.text || ""}
                  onChange={(e) => updateProperty("text", e.target.value)}
                  placeholder="Enter content..."
                />
              </div>
            )}

            {selectedElement.type === "input" && (
              <div className="space-y-1.5">
                <Label className="text-[11px] font-medium text-muted-foreground">
                  Placeholder
                </Label>
                <Input
                  value={selectedElement.properties.placeholder || ""}
                  onChange={(e) =>
                    updateProperty("placeholder", e.target.value)
                  }
                  className="h-8 text-xs bg-muted/30 border-none"
                />
              </div>
            )}

            {selectedElement.type === "image" && (
              <div className="space-y-1.5">
                <Label className="text-[11px] font-medium text-muted-foreground">
                  Source URL
                </Label>
                <Input
                  value={selectedElement.properties.imageUrl || ""}
                  onChange={(e) => updateProperty("imageUrl", e.target.value)}
                  className="h-8 text-xs bg-muted/30 border-none"
                  placeholder="https://images.unsplash.com/..."
                />
              </div>
            )}

            <Separator className="bg-muted/50" />

            <div className="space-y-4">
              <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest">
                Typography
              </Label>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <span className="text-[10px] text-muted-foreground font-medium">
                    Font Size
                  </span>
                  <Input
                    value={selectedElement.properties.fontSize || "16px"}
                    onChange={(e) => updateProperty("fontSize", e.target.value)}
                    className="h-8 text-xs bg-muted/30 border-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="text-[10px] text-muted-foreground font-medium">
                    Weight
                  </span>
                  <Select
                    value={selectedElement.properties.fontWeight || "400"}
                    onValueChange={(v) => updateProperty("fontWeight", v)}
                  >
                    <SelectTrigger className="h-8 text-xs bg-muted/30 border-none">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="300">Light</SelectItem>
                      <SelectItem value="400">Regular</SelectItem>
                      <SelectItem value="500">Medium</SelectItem>
                      <SelectItem value="600">Semibold</SelectItem>
                      <SelectItem value="700">Bold</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] text-muted-foreground font-medium">
                  Alignment
                </span>
                <div className="flex bg-muted/30 p-1 rounded-lg">
                  <Button
                    variant={
                      selectedElement.properties.textAlign === "left"
                        ? "background"
                        : "ghost"
                    }
                    size="sm"
                    className={cn(
                      "flex-1 h-7 rounded-md",
                      selectedElement.properties.textAlign === "left" &&
                        "bg-background shadow-sm",
                    )}
                    onClick={() => updateProperty("textAlign", "left")}
                  >
                    <AlignLeft className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    variant={
                      selectedElement.properties.textAlign === "center"
                        ? "background"
                        : "ghost"
                    }
                    size="sm"
                    className={cn(
                      "flex-1 h-7 rounded-md",
                      selectedElement.properties.textAlign === "center" &&
                        "bg-background shadow-sm",
                    )}
                    onClick={() => updateProperty("textAlign", "center")}
                  >
                    <AlignCenter className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    variant={
                      selectedElement.properties.textAlign === "right"
                        ? "background"
                        : "ghost"
                    }
                    size="sm"
                    className={cn(
                      "flex-1 h-7 rounded-md",
                      selectedElement.properties.textAlign === "right" &&
                        "bg-background shadow-sm",
                    )}
                    onClick={() => updateProperty("textAlign", "right")}
                  >
                    <AlignRight className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="design" className="space-y-6 mt-0">
            <div className="space-y-4">
              <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest">
                Colors
              </Label>
              <div className="grid gap-3">
                <div className="flex items-center justify-between bg-muted/20 p-2 rounded-xl border border-border/50">
                  <span className="text-[11px] font-medium pl-1">
                    Background
                  </span>
                  <div className="flex gap-2">
                    <Input
                      type="color"
                      value={
                        selectedElement.properties.backgroundColor || "#ffffff"
                      }
                      onChange={(e) =>
                        updateProperty("backgroundColor", e.target.value)
                      }
                      className="h-6 w-6 p-0 border-none bg-transparent cursor-pointer"
                    />
                    <span className="text-[10px] font-mono w-14 text-center">
                      {selectedElement.properties.backgroundColor || "#FFF"}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between bg-muted/20 p-2 rounded-xl border border-border/50">
                  <span className="text-[11px] font-medium pl-1">
                    Text Color
                  </span>
                  <div className="flex gap-2">
                    <Input
                      type="color"
                      value={selectedElement.properties.color || "#000000"}
                      onChange={(e) => updateProperty("color", e.target.value)}
                      className="h-6 w-6 p-0 border-none bg-transparent cursor-pointer"
                    />
                    <span className="text-[10px] font-mono w-14 text-center">
                      {selectedElement.properties.color || "#000"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <Separator className="bg-muted/50" />

            <div className="space-y-4">
              <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest">
                Visuals
              </Label>
              <div className="space-y-3">
                <div className="flex justify-between items-center mb-1">
                  <Label className="text-[11px] font-medium">
                    Border Radius
                  </Label>
                  <span className="text-[10px] font-mono text-muted-foreground">
                    {selectedElement.properties.borderRadius || "0px"}
                  </span>
                </div>
                <Slider
                  value={[
                    parseInt(selectedElement.properties.borderRadius || "0"),
                  ]}
                  onValueChange={(v) =>
                    updateProperty("borderRadius", `${v[0]}px`)
                  }
                  max={50}
                  step={1}
                />
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex justify-between items-center mb-1">
                  <Label className="text-[11px] font-medium">Opacity</Label>
                  <span className="text-[10px] font-mono text-muted-foreground">
                    {Math.round(
                      parseFloat(selectedElement.properties.opacity || "1") *
                        100,
                    )}
                    %
                  </span>
                </div>
                <Slider
                  value={[
                    parseInt(
                      (
                        parseFloat(selectedElement.properties.opacity || "1") *
                        100
                      ).toString(),
                    ),
                  ]}
                  onValueChange={(v) =>
                    updateProperty("opacity", (v[0] / 100).toString())
                  }
                  max={100}
                  step={1}
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label className="text-[11px] font-medium">Shadow</Label>
              <Select
                value={selectedElement.properties.boxShadow || "none"}
                onValueChange={(v) => updateProperty("boxShadow", v)}
              >
                <SelectTrigger className="h-8 text-xs bg-muted/30 border-none">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="0 1px 2px 0 rgb(0 0 0 / 0.05)">
                    Small
                  </SelectItem>
                  <SelectItem value="0 4px 6px -1px rgb(0 0 0 / 0.1)">
                    Medium
                  </SelectItem>
                  <SelectItem value="0 10px 15px -3px rgb(0 0 0 / 0.1)">
                    Large
                  </SelectItem>
                  <SelectItem value="0 20px 25px -5px rgb(0 0 0 / 0.1)">
                    Extra Large
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </TabsContent>

          <TabsContent value="layout" className="space-y-6 mt-0">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Maximize2 className="w-3.5 h-3.5 text-muted-foreground" />
                <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest">
                  Dimensions
                </Label>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-[10px] text-muted-foreground">
                    Width
                  </Label>
                  <Input
                    value={selectedElement.properties.width || "auto"}
                    onChange={(e) => updateProperty("width", e.target.value)}
                    className="h-8 text-xs bg-muted/30 border-none"
                    placeholder="e.g. 100% or 200px"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[10px] text-muted-foreground">
                    Height
                  </Label>
                  <Input
                    value={selectedElement.properties.height || "auto"}
                    onChange={(e) => updateProperty("height", e.target.value)}
                    className="h-8 text-xs bg-muted/30 border-none"
                    placeholder="e.g. 100vh or 200px"
                  />
                </div>
              </div>
            </div>

            <Separator className="bg-muted/50" />

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-muted-foreground" />
                <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest">
                  Spacing & Layout
                </Label>
              </div>

              <div className="space-y-1.5">
                <Label className="text-[11px] font-medium">Padding</Label>
                <Input
                  value={selectedElement.properties.padding || "0px"}
                  onChange={(e) => updateProperty("padding", e.target.value)}
                  className="h-8 text-xs bg-muted/30 border-none"
                  placeholder="e.g. 16px or 10px 20px"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-[11px] font-medium">Margin</Label>
                <Input
                  value={selectedElement.properties.margin || "0px"}
                  onChange={(e) => updateProperty("margin", e.target.value)}
                  className="h-8 text-xs bg-muted/30 border-none"
                  placeholder="e.g. 16px or 10px auto"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-[11px] font-medium">Display</Label>
                <Select
                  value={selectedElement.properties.display || "block"}
                  onValueChange={(v: any) => updateProperty("display", v)}
                >
                  <SelectTrigger className="h-8 text-xs bg-muted/30 border-none">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="block">Block</SelectItem>
                    <SelectItem value="inline-block">Inline Block</SelectItem>
                    <SelectItem value="flex">Flexbox</SelectItem>
                    <SelectItem value="grid">CSS Grid</SelectItem>
                    <SelectItem value="none">Hidden</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {selectedElement.properties.display === "flex" && (
                <div className="space-y-4 pl-3 border-l-2 border-primary/20 bg-primary/5 p-3 rounded-r-xl">
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-tight">
                      Direction
                    </span>
                    <Select
                      value={selectedElement.properties.flexDirection || "row"}
                      onValueChange={(v: any) =>
                        updateProperty("flexDirection", v)
                      }
                    >
                      <SelectTrigger className="h-7 text-xs border-none bg-background shadow-sm">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="row">Horizontal (Row)</SelectItem>
                        <SelectItem value="column">
                          Vertical (Column)
                        </SelectItem>
                        <SelectItem value="row-reverse">Row Reverse</SelectItem>
                        <SelectItem value="column-reverse">
                          Column Reverse
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-tight">
                      Alignment
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <Select
                        value={
                          selectedElement.properties.justifyContent ||
                          "flex-start"
                        }
                        onValueChange={(v) =>
                          updateProperty("justifyContent", v)
                        }
                      >
                        <SelectTrigger
                          className="h-7 text-[10px] border-none bg-background shadow-sm"
                          title="Justify Content"
                        >
                          <SelectValue placeholder="Justify" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="flex-start">Start</SelectItem>
                          <SelectItem value="center">Center</SelectItem>
                          <SelectItem value="flex-end">End</SelectItem>
                          <SelectItem value="space-between">Between</SelectItem>
                          <SelectItem value="space-around">Around</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select
                        value={
                          selectedElement.properties.alignItems || "stretch"
                        }
                        onValueChange={(v) => updateProperty("alignItems", v)}
                      >
                        <SelectTrigger
                          className="h-7 text-[10px] border-none bg-background shadow-sm"
                          title="Align Items"
                        >
                          <SelectValue placeholder="Align" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="flex-start">Start</SelectItem>
                          <SelectItem value="center">Center</SelectItem>
                          <SelectItem value="flex-end">End</SelectItem>
                          <SelectItem value="stretch">Stretch</SelectItem>
                          <SelectItem value="baseline">Baseline</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-tight">
                      Gap
                    </span>
                    <Input
                      value={selectedElement.properties.gap || "0px"}
                      onChange={(e) => updateProperty("gap", e.target.value)}
                      className="h-7 text-xs border-none bg-background shadow-sm"
                      placeholder="e.g. 12px"
                    />
                  </div>
                </div>
              )}
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
