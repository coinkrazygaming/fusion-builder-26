import { Settings2, Trash2, AlignLeft, AlignCenter, AlignRight } from "lucide-react";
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
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Settings2 className="w-4 h-4 text-muted-foreground" />
          <h3 className="font-semibold text-sm">Properties</h3>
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

      <Tabs defaultValue="content" className="flex-1 flex flex-col overflow-hidden">
        <TabsList className="grid w-full grid-cols-3 p-1 bg-muted/50">
          <TabsTrigger value="content" className="text-xs">
            Content
          </TabsTrigger>
          <TabsTrigger value="design" className="text-xs">
            Design
          </TabsTrigger>
          <TabsTrigger value="layout" className="text-xs">
            Layout
          </TabsTrigger>
        </TabsList>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <TabsContent value="content" className="space-y-4 mt-0">
            <div className="space-y-2">
              <Label className="text-[11px] font-semibold uppercase text-muted-foreground tracking-wider">
                Label
              </Label>
              <Input
                value={selectedElement.label}
                onChange={(e) => updateLabel(e.target.value)}
                className="h-9 text-sm"
              />
            </div>

            {(selectedElement.type === "text" || selectedElement.type === "button") && (
              <div className="space-y-2">
                <Label className="text-[11px] font-semibold uppercase text-muted-foreground tracking-wider">
                  Text Content
                </Label>
                <textarea
                  className="w-full p-2 rounded-md border border-input bg-background text-sm resize-none focus:outline-none focus:ring-1 focus:ring-primary"
                  rows={3}
                  value={selectedElement.properties.text || ""}
                  onChange={(e) => updateProperty("text", e.target.value)}
                  placeholder="Enter text..."
                />
              </div>
            )}

            {selectedElement.type === "input" && (
              <div className="space-y-2">
                <Label className="text-[11px] font-semibold uppercase text-muted-foreground tracking-wider">
                  Placeholder
                </Label>
                <Input
                  value={selectedElement.properties.placeholder || ""}
                  onChange={(e) => updateProperty("placeholder", e.target.value)}
                  className="h-9 text-sm"
                />
              </div>
            )}

            {selectedElement.type === "image" && (
              <div className="space-y-2">
                <Label className="text-[11px] font-semibold uppercase text-muted-foreground tracking-wider">
                  Image URL
                </Label>
                <Input
                  value={selectedElement.properties.imageUrl || ""}
                  onChange={(e) => updateProperty("imageUrl", e.target.value)}
                  className="h-9 text-sm"
                  placeholder="https://..."
                />
              </div>
            )}

            <div className="space-y-2">
              <Label className="text-[11px] font-semibold uppercase text-muted-foreground tracking-wider">
                Typography
              </Label>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <span className="text-[10px] text-muted-foreground">Size</span>
                  <Input
                    value={selectedElement.properties.fontSize || "16px"}
                    onChange={(e) => updateProperty("fontSize", e.target.value)}
                    className="h-8 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-muted-foreground">Weight</span>
                  <Select
                    value={selectedElement.properties.fontWeight || "400"}
                    onValueChange={(v) => updateProperty("fontWeight", v)}
                  >
                    <SelectTrigger className="h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="400">Regular</SelectItem>
                      <SelectItem value="500">Medium</SelectItem>
                      <SelectItem value="600">Semibold</SelectItem>
                      <SelectItem value="700">Bold</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex gap-1 mt-2">
                <Button
                  variant={selectedElement.properties.textAlign === "left" ? "default" : "outline"}
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => updateProperty("textAlign", "left")}
                >
                  <AlignLeft className="w-3 h-3" />
                </Button>
                <Button
                  variant={selectedElement.properties.textAlign === "center" ? "default" : "outline"}
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => updateProperty("textAlign", "center")}
                >
                  <AlignCenter className="w-3 h-3" />
                </Button>
                <Button
                  variant={selectedElement.properties.textAlign === "right" ? "default" : "outline"}
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => updateProperty("textAlign", "right")}
                >
                  <AlignRight className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="design" className="space-y-4 mt-0">
            <div className="space-y-2">
              <Label className="text-[11px] font-semibold uppercase text-muted-foreground tracking-wider">
                Colors
              </Label>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-muted-foreground">Background</span>
                  <div className="flex gap-2">
                    <Input
                      type="color"
                      value={selectedElement.properties.backgroundColor || "#ffffff"}
                      onChange={(e) => updateProperty("backgroundColor", e.target.value)}
                      className="h-8 w-8 p-0 border-none"
                    />
                    <Input
                      value={selectedElement.properties.backgroundColor || "#ffffff"}
                      onChange={(e) => updateProperty("backgroundColor", e.target.value)}
                      className="h-8 w-20 text-xs"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-muted-foreground">Text Color</span>
                  <div className="flex gap-2">
                    <Input
                      type="color"
                      value={selectedElement.properties.color || "#000000"}
                      onChange={(e) => updateProperty("color", e.target.value)}
                      className="h-8 w-8 p-0 border-none"
                    />
                    <Input
                      value={selectedElement.properties.color || "#000000"}
                      onChange={(e) => updateProperty("color", e.target.value)}
                      className="h-8 w-20 text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[11px] font-semibold uppercase text-muted-foreground tracking-wider">
                Border Radius
              </Label>
              <Slider
                value={[parseInt(selectedElement.properties.borderRadius || "0")]}
                onValueChange={(v) => updateProperty("borderRadius", `${v[0]}px`)}
                max={50}
                step={1}
                className="py-4"
              />
              <span className="text-xs text-muted-foreground">{selectedElement.properties.borderRadius || "0px"}</span>
            </div>

            <div className="space-y-2">
              <Label className="text-[11px] font-semibold uppercase text-muted-foreground tracking-wider">
                Opacity
              </Label>
              <Slider
                value={[parseInt((parseFloat(selectedElement.properties.opacity || "1") * 100).toString())]}
                onValueChange={(v) => updateProperty("opacity", (v[0] / 100).toString())}
                max={100}
                step={1}
                className="py-4"
              />
              <span className="text-xs text-muted-foreground">
                {Math.round(parseFloat(selectedElement.properties.opacity || "1") * 100)}%
              </span>
            </div>
          </TabsContent>

          <TabsContent value="layout" className="space-y-4 mt-0">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label className="text-[11px] font-semibold uppercase text-muted-foreground tracking-wider">
                  Width
                </Label>
                <Input
                  value={selectedElement.properties.width || "auto"}
                  onChange={(e) => updateProperty("width", e.target.value)}
                  className="h-8 text-xs"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[11px] font-semibold uppercase text-muted-foreground tracking-wider">
                  Height
                </Label>
                <Input
                  value={selectedElement.properties.height || "auto"}
                  onChange={(e) => updateProperty("height", e.target.value)}
                  className="h-8 text-xs"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[11px] font-semibold uppercase text-muted-foreground tracking-wider">
                Padding
              </Label>
              <Input
                value={selectedElement.properties.padding || "0px"}
                onChange={(e) => updateProperty("padding", e.target.value)}
                className="h-8 text-xs"
                placeholder="e.g. 10px 20px"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-[11px] font-semibold uppercase text-muted-foreground tracking-wider">
                Display
              </Label>
              <Select
                value={selectedElement.properties.display || "block"}
                onValueChange={(v: any) => updateProperty("display", v)}
              >
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="block">Block</SelectItem>
                  <SelectItem value="inline">Inline</SelectItem>
                  <SelectItem value="flex">Flex</SelectItem>
                  <SelectItem value="grid">Grid</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {selectedElement.properties.display === "flex" && (
              <div className="space-y-2 pl-4 border-l-2 border-muted mt-2">
                <Label className="text-[11px] font-semibold uppercase text-muted-foreground tracking-wider">
                  Flex Settings
                </Label>
                <div className="space-y-2">
                  <span className="text-[10px] text-muted-foreground">Direction</span>
                  <Select
                    value={selectedElement.properties.flexDirection || "row"}
                    onValueChange={(v: any) => updateProperty("flexDirection", v)}
                  >
                    <SelectTrigger className="h-7 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="row">Row</SelectItem>
                      <SelectItem value="column">Column</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] text-muted-foreground">Gap</span>
                  <Input
                    value={selectedElement.properties.gap || "0px"}
                    onChange={(e) => updateProperty("gap", e.target.value)}
                    className="h-7 text-xs"
                  />
                </div>
              </div>
            )}
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
