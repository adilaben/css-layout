// ─────────────────────────────────────────────
// Base Layout Types
// ─────────────────────────────────────────────
export type LayoutMode = "flex" | "grid" | "position";
export type OutputFormat = "tailwind" | "css" | "bootstrap";

// ─────────────────────────────────────────────
// Flexbox Types
// ─────────────────────────────────────────────
export type FlexDirection = "row" | "column" | "row-reverse" | "column-reverse";
export type JustifyContent =
  | "flex-start"
  | "flex-end"
  | "center"
  | "space-between"
  | "space-around"
  | "space-evenly";
export type AlignItems = "flex-start" | "flex-end" | "center" | "stretch" | "baseline";
export type FlexWrap = "nowrap" | "wrap" | "wrap-reverse";
export type AlignContent =
  | "normal"
  | "flex-start"
  | "flex-end"
  | "center"
  | "space-between"
  | "space-around"
  | "stretch";
export type AlignSelf = "auto" | "flex-start" | "flex-end" | "center" | "stretch" | "baseline";

export interface FlexContainer {
  id: string;
  color: string;
  flexGrow: number;
  flexShrink: number;
  flexBasis: string;
  flexBasisValue: string;
  flexBasisUnit: string;
  alignSelf: AlignSelf;
  order: number;
  isContainer: boolean;
  childItems: FlexContainer[];
  // Optional: set when item becomes a sub-container
  flexDirection?: FlexDirection;
  justifyContent?: JustifyContent;
  alignItems?: AlignItems;
  alignContent?: AlignContent;
  flexWrap?: FlexWrap;
  gap?: number;
  padding?: number;
  // Optional: explicit sizing
  width?: string | number;
  height?: string | number;
  widthUnit?: "px" | "%";
  heightUnit?: "px" | "%";
}

export interface FlexboxProps {
  justifyContent: JustifyContent;
  alignItems: AlignItems;
  alignContent: AlignContent;
  flexDirection: FlexDirection;
  flexWrap?: FlexWrap;
  gap: number;
}

/** Snapshot of container-level flex properties, used for undo/redo history */
export interface FlexSnapshot {
  items: FlexContainer[];
  flexDirection: FlexDirection;
  justifyContent: JustifyContent;
  alignItems: AlignItems;
  alignContent: AlignContent;
  flexWrap: FlexWrap;
  gap: number;
  padding: number;
}

export type ItemModificationFunction = (
  itemId: string,
  propertyName: keyof FlexContainer,
  value: FlexContainer[keyof FlexContainer]
) => void;

export type DragEventHandler = (
  e: React.DragEvent<HTMLDivElement>,
  itemId: string
) => void;

// ─────────────────────────────────────────────
// Grid Types
// ─────────────────────────────────────────────
export interface GridPosition {
  x: number;
  y: number;
}

export interface Zone {
  start: GridPosition;
  end: GridPosition;
  current?: boolean;
}

export interface GridConfig {
  cols: number;
  rows: number;
  colGap: number;
  rowGap: number;
  padding: number;
}

export interface GridProps {
  columns: number;
  rows: number;
  colGap: number;
  rowGap: number;
  padding: number;
  zones: Zone[];
}

// ─────────────────────────────────────────────
// Position Types
// ─────────────────────────────────────────────
export interface PositionElement {
  id: number;
  position: {
    top?: number;
    left?: number;
    bottom?: number;
    right?: number;
  };
}

export interface PositionProps {
  elements: PositionElement[];
}

// ─────────────────────────────────────────────
// Component Props
// ─────────────────────────────────────────────
export interface CellProps {
  onMouseDown?: (event: React.MouseEvent<HTMLDivElement>) => void;
  onMouseUp?: (event: React.MouseEvent<HTMLDivElement>) => void;
  onMouseEnter?: (event: React.MouseEvent<HTMLDivElement>) => void;
  style?: React.CSSProperties;
  selected: boolean;
}

export interface PreviewProps {
  zones: Zone[];
  current: Zone | null;
  removeZone: (index: number) => void;
  cols: number;
  rows: number;
  colGap: number;
  rowGap: number;
  padding: number;
}

export interface StudioProps {
  outputFormat: OutputFormat;
  onCodeGenerate: (
    code: string | { html: string; jsx: string } | { css: string; html: string; jsx: string }
  ) => void;
}

export interface StudioContentProps {
  selectedLayout: LayoutMode;
  outputFormat: OutputFormat;
  onCodeGenerate: (
    code: string | { html: string; jsx: string } | { css: string; html: string; jsx: string }
  ) => void;
}

export interface CodeBlockProps {
  label: string;
  code: string;
  type: OutputFormat | "html" | "jsx";
  copyToClipboard: (code: string, type: string) => void;
  copiedState: Record<string, boolean>;
}

export interface CodeOutputProps {
  generatedCode: string | { css?: string; html: string; jsx: string };
  outputFormat: OutputFormat;
  onFormatChange: (format: OutputFormat) => void;
  copiedState: Record<string, boolean>;
  setCopiedState: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
}

export interface LayoutSelectorProps {
  selectedLayout: LayoutMode;
  onLayoutChange: (layout: LayoutMode) => void;
}

export interface GridDisplayProps {
  cols: number;
  rows: number;
  colGap: number;
  rowGap: number;
  padding: number;
  grid: boolean[][];
  zones: Zone[];
  currentSelection: (Zone & { current: boolean }) | null;
  onMouseDown: (x: number, y: number, e: React.MouseEvent) => void;
  onMouseUp: () => void;
  onMouseEnter: (x: number, y: number) => void;
  onRemoveZone: (index: number) => void;
}

export interface GridControlsProps {
  cols: number;
  rows: number;
  colGap: number;
  rowGap: number;
  padding: number;
  onGridChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onReset: () => void;
}

export interface FlexDisplayProps {
  items: FlexContainer[];
  flexDirection: FlexDirection;
  justifyContent: JustifyContent;
  alignItems: AlignItems;
  alignContent: AlignContent;
  flexWrap: FlexWrap;
  gap: number;
  padding: number;
  activeFlexDirection: FlexDirection;
  activeJustifyContent: JustifyContent;
  activeAlignItems: AlignItems;
  activeAlignContent: AlignContent;
  activeFlexWrap: FlexWrap;
  activeGap?: number;
  activePadding?: number;
  selectedContainerId: string | null;
  handleDragStart: DragEventHandler;
  handleDragEnd: () => void;
  handleDragEnter: DragEventHandler;
  handleRemoveItem: (id: string) => void;
  handleToggleGroup: (id: string) => void;
  updateItemProperty: ItemModificationFunction;
  addSubItem: (id: string) => void;
  setSelectedContainerId: (id: string | null) => void;
  findItemById: (
    items: FlexContainer[],
    id: string
  ) => { item: FlexContainer; parentItems: FlexContainer[]; index: number; depth: number } | null;
}

export interface FlexControlsProps {
  items: FlexContainer[];
  flexDirection: FlexDirection;
  justifyContent: JustifyContent;
  alignItems: AlignItems;
  alignContent: AlignContent;
  flexWrap: FlexWrap;
  gap: number;
  padding: number;
  selectedContainerId: string | null;
  setFlexDirection: (value: FlexDirection) => void;
  setJustifyContent: (value: JustifyContent) => void;
  setAlignItems: (value: AlignItems) => void;
  setAlignContent: (value: AlignContent) => void;
  setFlexWrap: (value: FlexWrap) => void;
  setGap: (value: number) => void;
  setPadding: (value: number) => void;
  handleAddItem: (containerId?: string | null) => void;
  handleReset: () => void;
  findItemById: (
    items: FlexContainer[],
    id: string,
    parentItemsRef?: FlexContainer[] | null
  ) => { item: FlexContainer; parentItems: FlexContainer[]; index: number; depth: number } | null;
}

export interface ItemPropertiesProps {
  item: FlexContainer;
  itemNumber: string | null;
  updateItemProperty: ItemModificationFunction;
  onClose: () => void;
}

export interface FlexItemProps {
  item: FlexContainer;
  handleDragStart: DragEventHandler;
  handleDragEnter: DragEventHandler;
  handleDragEnd: () => void;
  handleRemoveItem: (itemId: string) => void;
  handleToggleGroup: (itemId: string) => void;
  updateItemProperty: ItemModificationFunction;
  addSubItem: (containerId: string) => void;
  setSelectedContainerId: (id: string | null) => void;
  selectedContainerId: string | null;
  depth: number;
}

// ─────────────────────────────────────────────
// SVG Control Types
// ─────────────────────────────────────────────
export type SvgColors = {
  normal1: string;
  normal2: string;
  normal3: string;
};

export type SVG = {
  width: number;
  height: number;
  viewBox: string;
};

export interface AlignControlsProps {
  flexDirection: FlexDirection;
  alignItems: AlignItems;
  setAlignItems: (value: AlignItems) => void;
  colors: SvgColors;
  svg: SVG;
}

export interface AlignContentControlsProps {
  alignContent: AlignContent;
  setAlignContent: (value: AlignContent) => void;
  colors: SvgColors;
  svg: SVG;
}

export interface SpreadControlsProps {
  flexDirection: FlexDirection;
  justifyContent: JustifyContent;
  setJustifyContent: (value: JustifyContent) => void;
  colors: SvgColors;
  svg: SVG;
}

export interface DirectionControlsProps {
  flexDirection: FlexDirection;
  setFlexDirection: (value: FlexDirection) => void;
  colors: SvgColors;
  svg: SVG;
}

export interface WrapControlsProps {
  flexWrap: FlexWrap;
  setFlexWrap: (value: FlexWrap) => void;
  colors: SvgColors;
  svg: SVG;
}
