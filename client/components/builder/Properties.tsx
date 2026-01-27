import { Settings2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";

export default function BuilderProperties() {
  return (
    <div className="p-4 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4">
        <Settings2 className="w-4 h-4 text-muted-foreground" />
        <h3 className="font-semibold text-sm">Properties</h3>
      </div>

      <Tabs
        defaultValue="design"
        className="flex-1 flex flex-col overflow-hidden"
      >
        <TabsList className="grid w-full grid-cols-3 mb-4">
          <TabsTrigger value="design" className="text-xs">
            Design
          </TabsTrigger>
          <TabsTrigger value="layout" className="text-xs">
            Layout
          </TabsTrigger>
          <TabsTrigger value="content" className="text-xs">
            Content
          </TabsTrigger>
        </TabsList>

        <div className="flex-1 overflow-y-auto space-y-4">
          <TabsContent value="design" className="space-y-4 mt-0">
            <div className="space-y-2">
              <Label className="text-xs font-medium">Background Color</Label>
              <div className="flex gap-2">
                <Input
                  type="color"
                  defaultValue="#ffffff"
                  className="h-10 w-14"
                />
                <Input type="text" placeholder="#ffffff" className="text-xs" />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-medium">Border Radius</Label>
              <Slider defaultValue={[8]} max={50} step={1} className="w-full" />
              <span className="text-xs text-muted-foreground">8px</span>
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-medium">Shadow</Label>
              <select className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm">
                <option>None</option>
                <option>Small</option>
                <option>Medium</option>
                <option>Large</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-medium">Opacity</Label>
              <Slider
                defaultValue={[100]}
                max={100}
                step={1}
                className="w-full"
              />
              <span className="text-xs text-muted-foreground">100%</span>
            </div>
          </TabsContent>

          <TabsContent value="layout" className="space-y-4 mt-0">
            <div className="space-y-2">
              <Label className="text-xs font-medium">Width</Label>
              <Input type="text" placeholder="auto" className="text-xs" />
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-medium">Height</Label>
              <Input type="text" placeholder="auto" className="text-xs" />
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-medium">Display</Label>
              <select className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm">
                <option>Block</option>
                <option>Inline</option>
                <option>Flex</option>
                <option>Grid</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-medium">Padding</Label>
              <div className="grid grid-cols-4 gap-2">
                <Input
                  type="number"
                  placeholder="T"
                  className="text-xs"
                  defaultValue="0"
                />
                <Input
                  type="number"
                  placeholder="R"
                  className="text-xs"
                  defaultValue="0"
                />
                <Input
                  type="number"
                  placeholder="B"
                  className="text-xs"
                  defaultValue="0"
                />
                <Input
                  type="number"
                  placeholder="L"
                  className="text-xs"
                  defaultValue="0"
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="content" className="space-y-4 mt-0">
            <div className="space-y-2">
              <Label className="text-xs font-medium">Text Content</Label>
              <textarea
                className="w-full p-2 rounded-lg border border-border bg-background text-xs resize-none"
                rows={3}
                placeholder="Enter text..."
              />
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-medium">Font Size</Label>
              <Input
                type="number"
                placeholder="16"
                className="text-xs"
                defaultValue="16"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-medium">Font Weight</Label>
              <select className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm">
                <option>Regular (400)</option>
                <option>Medium (500)</option>
                <option>Semibold (600)</option>
                <option>Bold (700)</option>
              </select>
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
