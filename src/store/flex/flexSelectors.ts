import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@/store";
import { findItemById } from "./flexSlice";
import type {
  FlexDirection,
  JustifyContent,
  AlignItems,
  AlignContent,
  FlexWrap,
} from "@/utils/types";

// ── Raw state ──
export const selectFlexState = (state: RootState) => state.flex;
export const selectFlexItems = (state: RootState) => state.flex.items;
export const selectSelectedContainerId = (state: RootState) => state.flex.selectedContainerId;

// ── Undo/redo availability ──
export const selectCanUndo = (state: RootState) => state.flex.past.length > 0;
export const selectCanRedo = (state: RootState) => state.flex.future.length > 0;

// ── Drag state ──
export const selectIsDragging = (state: RootState) => state.flex.isDragging;
export const selectDraggedItemId = (state: RootState) => state.flex.draggedItemId;

// ── Root container properties ──
export const selectRootFlexDirection = (state: RootState) => state.flex.flexDirection;
export const selectRootJustifyContent = (state: RootState) => state.flex.justifyContent;
export const selectRootAlignItems = (state: RootState) => state.flex.alignItems;
export const selectRootAlignContent = (state: RootState) => state.flex.alignContent;
export const selectRootFlexWrap = (state: RootState) => state.flex.flexWrap;
export const selectRootGap = (state: RootState) => state.flex.gap;
export const selectRootPadding = (state: RootState) => state.flex.padding;

/** Returns the selected sub-container or the root container's flex properties. */
export const selectActiveContainerProps = createSelector(
  [selectFlexState, selectFlexItems, selectSelectedContainerId],
  (flexState, items, selectedId) => {
    if (!selectedId) {
      return {
        flexDirection: flexState.flexDirection,
        justifyContent: flexState.justifyContent,
        alignItems: flexState.alignItems,
        alignContent: flexState.alignContent,
        flexWrap: flexState.flexWrap,
        gap: flexState.gap,
        padding: flexState.padding,
      };
    }

    const result = findItemById(items, selectedId);
    if (!result) {
      return {
        flexDirection: flexState.flexDirection,
        justifyContent: flexState.justifyContent,
        alignItems: flexState.alignItems,
        alignContent: flexState.alignContent,
        flexWrap: flexState.flexWrap,
        gap: flexState.gap,
        padding: flexState.padding,
      };
    }

    const item = result.item;
    return {
      flexDirection: (item.flexDirection ?? "row") as FlexDirection,
      justifyContent: (item.justifyContent ?? "flex-start") as JustifyContent,
      alignItems: (item.alignItems ?? "stretch") as AlignItems,
      alignContent: (item.alignContent ?? "normal") as AlignContent,
      flexWrap: (item.flexWrap ?? "nowrap") as FlexWrap,
      gap: item.gap ?? 10,
      padding: item.padding ?? 10,
    };
  }
);

/** Serializable snapshot for export. */
export const selectExportSnapshot = createSelector([selectFlexState], (state) => ({
  items: state.items,
  flexDirection: state.flexDirection,
  justifyContent: state.justifyContent,
  alignItems: state.alignItems,
  alignContent: state.alignContent,
  flexWrap: state.flexWrap,
  gap: state.gap,
  padding: state.padding,
}));
