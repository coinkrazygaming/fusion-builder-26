export type ElementType =
  | "text"
  | "button"
  | "input"
  | "container"
  | "image"
  | "card";

export interface ElementProperties {
  text?: string;
  placeholder?: string;
  color?: string;
  fontSize?: string;
  fontWeight?: string;
  backgroundColor?: string;
  padding?: string;
  borderRadius?: string;
  border?: string;
  boxShadow?: string;
  opacity?: string;
  width?: string;
  height?: string;
  display?: "block" | "inline" | "flex" | "grid";
  flexDirection?: "row" | "column";
  alignItems?: string;
  justifyContent?: string;
  gap?: string;
  margin?: string;
  textAlign?: "left" | "center" | "right";
  imageUrl?: string;
}

export interface CanvasElement {
  id: string;
  type: ElementType;
  label: string;
  properties: ElementProperties;
  children?: string[]; // IDs of child elements
  parentId?: string;
}

export interface BuilderState {
  elements: Record<string, CanvasElement>;
  rootElementIds: string[];
  selectedId: string | null;
  history: any[]; // For undo/redo later
}
