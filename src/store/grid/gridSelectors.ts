import type { RootState } from "@/store";

export const selectGridConfig = (state: RootState) => state.grid.config;
export const selectGridCols = (state: RootState) => state.grid.config.cols;
export const selectGridRows = (state: RootState) => state.grid.config.rows;
export const selectGridColGap = (state: RootState) => state.grid.config.colGap;
export const selectGridRowGap = (state: RootState) => state.grid.config.rowGap;
export const selectGridPadding = (state: RootState) => state.grid.config.padding;
export const selectGridMatrix = (state: RootState) => state.grid.grid;
export const selectGridZones = (state: RootState) => state.grid.zones;
export const selectGridCurrentSelection = (state: RootState) => state.grid.currentSelection;
export const selectGridSelected = (state: RootState) => state.grid.selected;
