import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { GridConfig, GridPosition, Zone } from "@/utils/types";

// ─────────────────────────────────────────────
// State shape
// ─────────────────────────────────────────────

export interface GridState {
  config: GridConfig;
  grid: boolean[][];
  zones: Zone[];
  selected: GridPosition | null;
  lastSelected: GridPosition | undefined;
  currentSelection: (Zone & { current: boolean }) | null;
  lastClickTime: number;
}

// ─────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────

const DEFAULT_CONFIG: GridConfig = {
  cols: 12,
  rows: 4,
  colGap: 5,
  rowGap: 5,
  padding: 10,
};

const DOUBLE_CLICK_THRESHOLD = 300;

function makeEmptyGrid(rows: number, cols: number): boolean[][] {
  return Array.from({ length: rows }, () => Array(cols).fill(false));
}

// ─────────────────────────────────────────────
// Initial state
// ─────────────────────────────────────────────

const initialState: GridState = {
  config: DEFAULT_CONFIG,
  grid: makeEmptyGrid(DEFAULT_CONFIG.rows, DEFAULT_CONFIG.cols),
  zones: [],
  selected: null,
  lastSelected: undefined,
  currentSelection: null,
  lastClickTime: 0,
};

// ─────────────────────────────────────────────
// Slice
// ─────────────────────────────────────────────

const gridSlice = createSlice({
  name: "grid",
  initialState,
  reducers: {
    updateConfig(
      state,
      action: PayloadAction<{ name: string; value: string }>
    ) {
      const { name, value } = action.payload;
      const isDimension = name === "cols" || name === "rows";
      const min = isDimension ? 1 : 0;
      const parsed = parseInt(value);
      const newValue = isNaN(parsed) ? min : Math.max(min, parsed);

      const prev = state.config;
      const newConfig = { ...prev, [name]: newValue };

      if (isDimension) {
        const newGrid = makeEmptyGrid(newConfig.rows, newConfig.cols);
        // Preserve existing cells that fit in the new dimensions
        for (let i = 0; i < Math.min(newConfig.rows, prev.rows); i++) {
          for (let j = 0; j < Math.min(newConfig.cols, prev.cols); j++) {
            newGrid[i][j] = state.grid[i][j];
          }
        }

        // Clamp zones to new bounds
        const newZones = state.zones.map((zone) => ({
          start: {
            x: Math.min(zone.start.x, newConfig.cols - 1),
            y: Math.min(zone.start.y, newConfig.rows - 1),
          },
          end: {
            x: Math.min(zone.end.x, newConfig.cols - 1),
            y: Math.min(zone.end.y, newConfig.rows - 1),
          },
        }));

        state.grid = newGrid;
        state.zones = newZones;
      }

      state.config = newConfig;
    },

    reset(state) {
      state.config = DEFAULT_CONFIG;
      state.grid = makeEmptyGrid(DEFAULT_CONFIG.rows, DEFAULT_CONFIG.cols);
      state.zones = [];
      state.selected = null;
      state.lastSelected = undefined;
      state.currentSelection = null;
      state.lastClickTime = 0;
    },

    mouseDown(
      state,
      action: PayloadAction<{ x: number; y: number; currentTime: number }>
    ) {
      const { x, y, currentTime } = action.payload;
      const { cols, rows } = state.config;
      if (x >= cols || y >= rows || state.grid[y][x]) return;

      if (currentTime - state.lastClickTime < DOUBLE_CLICK_THRESHOLD) {
        // Double-click: add a single-cell zone
        state.grid[y][x] = true;
        state.zones.push({ start: { x, y }, end: { x, y } });
        state.selected = null;
        state.lastSelected = undefined;
        state.currentSelection = null;
        state.lastClickTime = 0;
      } else {
        state.selected = { x, y };
        state.lastClickTime = currentTime;
      }
    },

    mouseUp(state) {
      if (!state.selected || !state.lastSelected) return;

      const newZone: Zone = {
        start: {
          x: Math.min(state.selected.x, state.lastSelected.x),
          y: Math.min(state.selected.y, state.lastSelected.y),
        },
        end: {
          x: Math.max(state.selected.x, state.lastSelected.x),
          y: Math.max(state.selected.y, state.lastSelected.y),
        },
      };

      const { cols, rows } = state.config;
      for (let i = newZone.start.y; i <= newZone.end.y; i++) {
        for (let j = newZone.start.x; j <= newZone.end.x; j++) {
          if (i < rows && j < cols) {
            state.grid[i][j] = true;
          }
        }
      }

      state.zones.push(newZone);
      state.selected = null;
      state.lastSelected = undefined;
      state.currentSelection = null;
    },

    mouseEnter(state, action: PayloadAction<{ x: number; y: number }>) {
      const { x, y } = action.payload;
      if (!state.selected) return;

      const { cols, rows } = state.config;
      if (x >= cols || y >= rows) return;

      const newSelection = {
        start: {
          x: Math.min(state.selected.x, x),
          y: Math.min(state.selected.y, y),
        },
        end: {
          x: Math.max(state.selected.x, x),
          y: Math.max(state.selected.y, y),
        },
        current: true,
      };

      // Cancel if selection would overlap an occupied cell
      for (let i = newSelection.start.y; i <= newSelection.end.y; i++) {
        for (let j = newSelection.start.x; j <= newSelection.end.x; j++) {
          if (i < rows && j < cols && state.grid[i][j]) return;
        }
      }

      state.lastSelected = { x, y };
      state.currentSelection = newSelection;
    },

    removeZone(state, action: PayloadAction<number>) {
      const zone = state.zones[action.payload];
      if (!zone) return;

      const { cols, rows } = state.config;
      for (let i = zone.start.y; i <= zone.end.y; i++) {
        for (let j = zone.start.x; j <= zone.end.x; j++) {
          if (i < rows && j < cols) {
            state.grid[i][j] = false;
          }
        }
      }

      state.zones.splice(action.payload, 1);
    },
  },
});

export const { updateConfig, reset, mouseDown, mouseUp, mouseEnter, removeZone } =
  gridSlice.actions;

export default gridSlice.reducer;
