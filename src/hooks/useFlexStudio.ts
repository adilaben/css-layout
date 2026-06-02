"use client";

import { useCallback, useRef } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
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
  updateItemProperty as updateItemPropertyAction,
  setSelectedContainerId,
  dragStart,
  dragEnter,
  dragEnd,
  reset,
  undo,
  redo,
  importState,
} from "@/store/flex/flexSlice";
import {
  selectFlexItems,
  selectSelectedContainerId,
  selectActiveContainerProps,
  selectCanUndo,
  selectCanRedo,
  selectIsDragging,
  selectRootFlexDirection,
  selectRootJustifyContent,
  selectRootAlignItems,
  selectRootAlignContent,
  selectRootFlexWrap,
  selectRootGap,
  selectRootPadding,
  selectExportSnapshot,
} from "@/store/flex/flexSelectors";
import { findItemById } from "@/store/flex/flexSlice";
import type { DragEventHandler, ItemModificationFunction } from "@/utils/types";

/**
 * Encapsulates all flex studio state and handlers.
 * Components depend on this hook, not on Redux directly.
 */
export function useFlexStudio() {
  const dispatch = useAppDispatch();

  // ── State ──
  const items = useAppSelector(selectFlexItems);
  const selectedContainerId = useAppSelector(selectSelectedContainerId);
  const active = useAppSelector(selectActiveContainerProps);
  const canUndo = useAppSelector(selectCanUndo);
  const canRedo = useAppSelector(selectCanRedo);
  const isDragging = useAppSelector(selectIsDragging);

  // Root container properties (for code generation — always the root)
  const flexDirection = useAppSelector(selectRootFlexDirection);
  const justifyContent = useAppSelector(selectRootJustifyContent);
  const alignItems = useAppSelector(selectRootAlignItems);
  const alignContent = useAppSelector(selectRootAlignContent);
  const flexWrap = useAppSelector(selectRootFlexWrap);
  const gap = useAppSelector(selectRootGap);
  const padding = useAppSelector(selectRootPadding);
  const exportSnapshot = useAppSelector(selectExportSnapshot);

  // ── Debounce ref for dragEnter ──
  const dragEnterTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Handlers ──

  const handleSetFlexDirection = useCallback(
    (v: Parameters<typeof setFlexDirection>[0]) => dispatch(setFlexDirection(v)),
    [dispatch]
  );
  const handleSetJustifyContent = useCallback(
    (v: Parameters<typeof setJustifyContent>[0]) => dispatch(setJustifyContent(v)),
    [dispatch]
  );
  const handleSetAlignItems = useCallback(
    (v: Parameters<typeof setAlignItems>[0]) => dispatch(setAlignItems(v)),
    [dispatch]
  );
  const handleSetAlignContent = useCallback(
    (v: Parameters<typeof setAlignContent>[0]) => dispatch(setAlignContent(v)),
    [dispatch]
  );
  const handleSetFlexWrap = useCallback(
    (v: Parameters<typeof setFlexWrap>[0]) => dispatch(setFlexWrap(v)),
    [dispatch]
  );
  const handleSetGap = useCallback(
    (v: number) => dispatch(setGap(v)),
    [dispatch]
  );
  const handleSetPadding = useCallback(
    (v: number) => dispatch(setPadding(v)),
    [dispatch]
  );

  const handleAddItem = useCallback(
    (containerId?: string | null) =>
      dispatch(addItem({ containerId: containerId ?? selectedContainerId })),
    [dispatch, selectedContainerId]
  );

  const handleRemoveItem = useCallback(
    (itemId: string) => dispatch(removeItem(itemId)),
    [dispatch]
  );

  const handleToggleGroup = useCallback(
    (itemId: string) => dispatch(toggleGroup(itemId)),
    [dispatch]
  );

  const handleUpdateItemProperty: ItemModificationFunction = useCallback(
    (itemId, propertyName, value) =>
      dispatch(updateItemPropertyAction({ itemId, propertyName, value })),
    [dispatch]
  );

  const handleSetSelectedContainerId = useCallback(
    (id: string | null) => dispatch(setSelectedContainerId(id)),
    [dispatch]
  );

  const handleDragStart: DragEventHandler = useCallback(
    (e, itemId) => {
      dispatch(dragStart(itemId));
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", itemId);
    },
    [dispatch]
  );

  const handleDragEnter: DragEventHandler = useCallback(
    (e, itemId) => {
      e.preventDefault();
      if (dragEnterTimer.current) clearTimeout(dragEnterTimer.current);
      dragEnterTimer.current = setTimeout(() => {
        dispatch(dragEnter(itemId));
      }, 100);
    },
    [dispatch]
  );

  const handleDragEnd = useCallback(() => {
    if (dragEnterTimer.current) clearTimeout(dragEnterTimer.current);
    dispatch(dragEnd());
  }, [dispatch]);

  const handleReset = useCallback(() => dispatch(reset()), [dispatch]);
  const handleUndo = useCallback(() => dispatch(undo()), [dispatch]);
  const handleRedo = useCallback(() => dispatch(redo()), [dispatch]);

  const handleAddSubItem = useCallback(
    (containerId: string) => dispatch(addItem({ containerId })),
    [dispatch]
  );

  const handleExportState = useCallback(
    () => JSON.stringify(exportSnapshot),
    [exportSnapshot]
  );

  const handleImportState = useCallback(
    (json: string) => dispatch(importState(json)),
    [dispatch]
  );

  return {
    // Root state
    items,
    flexDirection,
    justifyContent,
    alignItems,
    alignContent,
    flexWrap,
    gap,
    padding,
    // Active container (selected sub-container or root)
    activeFlexDirection: active.flexDirection,
    activeJustifyContent: active.justifyContent,
    activeAlignItems: active.alignItems,
    activeAlignContent: active.alignContent,
    activeFlexWrap: active.flexWrap,
    activeGap: active.gap,
    activePadding: active.padding,
    // Interaction
    selectedContainerId,
    isDragging,
    canUndo,
    canRedo,
    // Handlers
    setFlexDirection: handleSetFlexDirection,
    setJustifyContent: handleSetJustifyContent,
    setAlignItems: handleSetAlignItems,
    setAlignContent: handleSetAlignContent,
    setFlexWrap: handleSetFlexWrap,
    setGap: handleSetGap,
    setPadding: handleSetPadding,
    handleAddItem,
    handleRemoveItem,
    handleToggleGroup,
    updateItemProperty: handleUpdateItemProperty,
    setSelectedContainerId: handleSetSelectedContainerId,
    handleDragStart,
    handleDragEnter,
    handleDragEnd,
    handleReset,
    handleUndo,
    handleRedo,
    addSubItem: handleAddSubItem,
    exportState: handleExportState,
    importState: handleImportState,
    findItemById,
  } as const;
}
