import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type {
  FlexContainer,
  FlexDirection,
  JustifyContent,
  AlignItems,
  AlignContent,
  FlexWrap,
  FlexSnapshot,
} from "@/utils/types";
import { getRandomColor } from "@/utils/getRandomColor";

// ─────────────────────────────────────────────
// State shape
// ─────────────────────────────────────────────

export interface FlexState {
  // Container-level flex properties
  items: FlexContainer[];
  flexDirection: FlexDirection;
  justifyContent: JustifyContent;
  alignItems: AlignItems;
  alignContent: AlignContent;
  flexWrap: FlexWrap;
  gap: number;
  padding: number;
  // Interaction state
  selectedContainerId: string | null;
  draggedItemId: string | null;
  targetItemId: string | null;
  isDragging: boolean;
  // Counter for deterministic item IDs
  nextItemNumber: number;
  // Undo / redo stacks (bounded to 50 entries)
  past: FlexSnapshot[];
  future: FlexSnapshot[];
}

const DEFAULT_SNAPSHOT: FlexSnapshot = {
  items: [],
  flexDirection: "row",
  justifyContent: "flex-start",
  alignItems: "stretch",
  alignContent: "normal",
  flexWrap: "nowrap",
  gap: 10,
  padding: 10,
};

// ─────────────────────────────────────────────
// Pure helper functions (work on plain arrays)
// ─────────────────────────────────────────────

export function findItemById(
  items: FlexContainer[],
  id: string,
  parentItemsRef: FlexContainer[] | null = null
): { item: FlexContainer; parentItems: FlexContainer[]; index: number; depth: number } | null {
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (item.id === id) {
      return { item, parentItems: parentItemsRef ?? items, index: i, depth: parentItemsRef ? 1 : 0 };
    }
    if (item.isContainer && item.childItems.length > 0) {
      const result = findItemById(item.childItems, id, item.childItems);
      if (result) return { ...result, depth: result.depth + 1 };
    }
  }
  return null;
}

function cloneItems(itemsToClone: FlexContainer[]): FlexContainer[] {
  return itemsToClone.map((item) => ({
    ...item,
    childItems: item.isContainer ? cloneItems(item.childItems) : [],
  }));
}

function createNewItem(number: number, id?: string): FlexContainer {
  return {
    id: id ?? `item-${number}`,
    color: getRandomColor(),
    flexGrow: 0,
    flexShrink: 1,
    flexBasis: "auto",
    flexBasisValue: "",
    flexBasisUnit: "px",
    alignSelf: "auto",
    order: 0,
    heightUnit: "px",
    widthUnit: "px",
    isContainer: false,
    childItems: [],
  };
}

function extractSnapshot(state: FlexState): FlexSnapshot {
  return {
    items: cloneItems(state.items),
    flexDirection: state.flexDirection,
    justifyContent: state.justifyContent,
    alignItems: state.alignItems,
    alignContent: state.alignContent,
    flexWrap: state.flexWrap,
    gap: state.gap,
    padding: state.padding,
  };
}

function pushHistory(state: FlexState) {
  state.past.push(extractSnapshot(state));
  if (state.past.length > 50) state.past.shift();
  state.future = [];
}

function buildInitialItems(nextNumber: number): { items: FlexContainer[]; nextNumber: number } {
  const items = [
    createNewItem(nextNumber, "item-1"),
    createNewItem(nextNumber, "item-2"),
    createNewItem(nextNumber, "item-3"),
  ];
  return { items, nextNumber: nextNumber + 3 };
}

// ─────────────────────────────────────────────
// Initial state
// ─────────────────────────────────────────────

const { items: initialItems } = buildInitialItems(1);

const initialState: FlexState = {
  ...DEFAULT_SNAPSHOT,
  items: initialItems,
  selectedContainerId: null,
  draggedItemId: null,
  targetItemId: null,
  isDragging: false,
  nextItemNumber: 4,
  past: [],
  future: [],
};

// ─────────────────────────────────────────────
// Slice
// ─────────────────────────────────────────────

const flexSlice = createSlice({
  name: "flex",
  initialState,
  reducers: {
    // ── Container-level property setters ──

    setFlexDirection(state, action: PayloadAction<FlexDirection>) {
      pushHistory(state);
      if (state.selectedContainerId) {
        updateNestedProperty(state.items, state.selectedContainerId, "flexDirection", action.payload);
      } else {
        state.flexDirection = action.payload;
      }
    },

    setJustifyContent(state, action: PayloadAction<JustifyContent>) {
      pushHistory(state);
      if (state.selectedContainerId) {
        updateNestedProperty(state.items, state.selectedContainerId, "justifyContent", action.payload);
      } else {
        state.justifyContent = action.payload;
      }
    },

    setAlignItems(state, action: PayloadAction<AlignItems>) {
      pushHistory(state);
      if (state.selectedContainerId) {
        updateNestedProperty(state.items, state.selectedContainerId, "alignItems", action.payload);
      } else {
        state.alignItems = action.payload;
      }
    },

    setAlignContent(state, action: PayloadAction<AlignContent>) {
      pushHistory(state);
      if (state.selectedContainerId) {
        updateNestedProperty(state.items, state.selectedContainerId, "alignContent", action.payload);
      } else {
        state.alignContent = action.payload;
      }
    },

    setFlexWrap(state, action: PayloadAction<FlexWrap>) {
      pushHistory(state);
      if (state.selectedContainerId) {
        updateNestedProperty(state.items, state.selectedContainerId, "flexWrap", action.payload);
      } else {
        state.flexWrap = action.payload;
      }
    },

    setGap(state, action: PayloadAction<number>) {
      pushHistory(state);
      const val = Math.max(0, Math.min(200, action.payload));
      if (state.selectedContainerId) {
        updateNestedProperty(state.items, state.selectedContainerId, "gap", val);
      } else {
        state.gap = val;
      }
    },

    setPadding(state, action: PayloadAction<number>) {
      pushHistory(state);
      const val = Math.max(0, Math.min(200, action.payload));
      if (state.selectedContainerId) {
        updateNestedProperty(state.items, state.selectedContainerId, "padding", val);
      } else {
        state.padding = val;
      }
    },

    // ── Item mutations ──

    addItem(state, action: PayloadAction<{ containerId?: string | null }>) {
      pushHistory(state);
      const newItem = createNewItem(state.nextItemNumber);
      state.nextItemNumber += 1;

      const containerId = action.payload.containerId ?? null;
      if (containerId) {
        addItemToContainer(state.items, containerId, newItem);
      } else {
        state.items.push(newItem);
      }
    },

    removeItem(state, action: PayloadAction<string>) {
      pushHistory(state);
      state.items = removeFromItems(state.items, action.payload);
      if (state.selectedContainerId === action.payload) {
        state.selectedContainerId = null;
      }
    },

    toggleGroup(state, action: PayloadAction<string>) {
      const result = findItemById(state.items, action.payload);
      if (result && result.depth >= 3) return;

      pushHistory(state);
      toggleInItems(state.items, action.payload);
    },

    updateItemProperty(
      state,
      action: PayloadAction<{
        itemId: string;
        propertyName: keyof FlexContainer;
        value: FlexContainer[keyof FlexContainer];
      }>
    ) {
      const { itemId, propertyName, value } = action.payload;
      updateNestedProperty(state.items, itemId, propertyName, value);
    },

    // ── Selection ──

    setSelectedContainerId(state, action: PayloadAction<string | null>) {
      state.selectedContainerId = action.payload;
    },

    // ── Drag ──

    dragStart(state, action: PayloadAction<string>) {
      state.isDragging = true;
      state.draggedItemId = action.payload;
    },

    dragEnter(state, action: PayloadAction<string>) {
      if (action.payload !== state.draggedItemId) {
        state.targetItemId = action.payload;
      }
    },

    dragEnd(state) {
      const { draggedItemId, targetItemId } = state;

      if (draggedItemId && targetItemId && draggedItemId !== targetItemId) {
        const cloned = cloneItems(state.items);
        const draggedResult = findItemById(cloned, draggedItemId);
        const targetResult = findItemById(cloned, targetItemId);

        if (draggedResult && targetResult) {
          const { item: draggedItem, parentItems: draggedParent, index: draggedIdx } = draggedResult;
          const { item: targetItem, parentItems: targetParent, index: targetIdx } = targetResult;

          draggedParent.splice(draggedIdx, 1);

          if (targetItem.isContainer && targetResult.depth < 2) {
            targetItem.childItems.push({ ...draggedItem });
          } else if (draggedParent === targetParent) {
            targetParent.splice(targetIdx, 0, { ...draggedItem });
          } else {
            targetParent.splice(targetIdx + 1, 0, { ...draggedItem });
          }

          pushHistory(state);
          state.items = cloned;
        }
      }

      state.isDragging = false;
      state.draggedItemId = null;
      state.targetItemId = null;
    },

    // ── Reset ──

    reset(state) {
      const { items } = buildInitialItems(1);
      Object.assign(state, {
        ...DEFAULT_SNAPSHOT,
        items,
        selectedContainerId: null,
        draggedItemId: null,
        targetItemId: null,
        isDragging: false,
        nextItemNumber: 4,
        past: [],
        future: [],
      });
    },

    // ── Undo / Redo ──

    undo(state) {
      if (state.past.length === 0) return;
      const prev = state.past.pop()!;
      state.future.unshift(extractSnapshot(state));
      applySnapshot(state, prev);
    },

    redo(state) {
      if (state.future.length === 0) return;
      const next = state.future.shift()!;
      state.past.push(extractSnapshot(state));
      applySnapshot(state, next);
    },

    // ── Import / Export ──

    importState(state, action: PayloadAction<string>) {
      try {
        const parsed = JSON.parse(action.payload) as Partial<FlexSnapshot>;
        if (!parsed.items || !Array.isArray(parsed.items)) throw new Error("Invalid format");
        pushHistory(state);
        applySnapshot(state, {
          items: parsed.items,
          flexDirection: parsed.flexDirection ?? "row",
          justifyContent: parsed.justifyContent ?? "flex-start",
          alignItems: parsed.alignItems ?? "stretch",
          alignContent: parsed.alignContent ?? "normal",
          flexWrap: parsed.flexWrap ?? "nowrap",
          gap: parsed.gap ?? 10,
          padding: parsed.padding ?? 10,
        });
        state.selectedContainerId = null;
      } catch {
        // Silently ignore invalid imports — UI shows error separately
      }
    },
  },
});

// ─────────────────────────────────────────────
// Immer-safe tree mutation helpers
// ─────────────────────────────────────────────

function updateNestedProperty(
  items: FlexContainer[],
  itemId: string,
  key: keyof FlexContainer,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  value: any
): boolean {
  for (const item of items) {
    if (item.id === itemId) {
      // @ts-expect-error — Immer draft allows this dynamic assignment
      item[key] = value;
      return true;
    }
    if (item.isContainer && updateNestedProperty(item.childItems, itemId, key, value)) {
      return true;
    }
  }
  return false;
}

function addItemToContainer(
  items: FlexContainer[],
  containerId: string,
  newItem: FlexContainer
): boolean {
  for (const item of items) {
    if (item.id === containerId && item.isContainer) {
      item.childItems.push(newItem);
      return true;
    }
    if (item.isContainer && addItemToContainer(item.childItems, containerId, newItem)) {
      return true;
    }
  }
  return false;
}

function removeFromItems(items: FlexContainer[], itemId: string): FlexContainer[] {
  return items
    .filter((item) => item.id !== itemId)
    .map((item) =>
      item.isContainer
        ? { ...item, childItems: removeFromItems(item.childItems, itemId) }
        : item
    );
}

function toggleInItems(items: FlexContainer[], itemId: string): void {
  for (const item of items) {
    if (item.id === itemId) {
      const wasContainer = item.isContainer;
      item.isContainer = !wasContainer;
      if (!wasContainer) {
        item.flexDirection = "row";
        item.justifyContent = "flex-start";
        item.alignItems = "stretch";
        item.flexWrap = "nowrap";
        item.gap = 8;
        item.padding = 8;
        item.childItems = [];
      }
      return;
    }
    if (item.isContainer) {
      toggleInItems(item.childItems, itemId);
    }
  }
}

function applySnapshot(state: FlexState, snapshot: FlexSnapshot) {
  state.items = snapshot.items;
  state.flexDirection = snapshot.flexDirection;
  state.justifyContent = snapshot.justifyContent;
  state.alignItems = snapshot.alignItems;
  state.alignContent = snapshot.alignContent;
  state.flexWrap = snapshot.flexWrap;
  state.gap = snapshot.gap;
  state.padding = snapshot.padding;
}

export const {
  setFlexDirection,
  setJustifyContent,
  setAlignItems,
  setAlignContent,
  setFlexWrap,
  setGap,
  setPadding,
  addItem,
  removeItem,
  toggleGroup,
  updateItemProperty,
  setSelectedContainerId,
  dragStart,
  dragEnter,
  dragEnd,
  reset,
  undo,
  redo,
  importState,
} = flexSlice.actions;

export default flexSlice.reducer;
