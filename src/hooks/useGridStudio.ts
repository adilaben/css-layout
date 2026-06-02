"use client";

import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  updateConfig,
  reset,
  mouseDown,
  mouseUp,
  mouseEnter,
  removeZone,
} from "@/store/grid/gridSlice";
import {
  selectGridCols,
  selectGridRows,
  selectGridColGap,
  selectGridRowGap,
  selectGridPadding,
  selectGridMatrix,
  selectGridZones,
  selectGridCurrentSelection,
} from "@/store/grid/gridSelectors";

/**
 * Encapsulates all grid studio state and handlers.
 * Components depend on this hook, not on Redux directly.
 */
export function useGridStudio() {
  const dispatch = useAppDispatch();

  const cols = useAppSelector(selectGridCols);
  const rows = useAppSelector(selectGridRows);
  const colGap = useAppSelector(selectGridColGap);
  const rowGap = useAppSelector(selectGridRowGap);
  const padding = useAppSelector(selectGridPadding);
  const grid = useAppSelector(selectGridMatrix);
  const zones = useAppSelector(selectGridZones);
  const currentSelection = useAppSelector(selectGridCurrentSelection);

  const handleGridChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      dispatch(updateConfig({ name: e.target.name, value: e.target.value }));
    },
    [dispatch]
  );

  const handleReset = useCallback(() => dispatch(reset()), [dispatch]);

  const handleMouseDown = useCallback(
    (x: number, y: number, e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      dispatch(mouseDown({ x, y, currentTime: Date.now() }));
    },
    [dispatch]
  );

  const handleMouseUp = useCallback(() => dispatch(mouseUp()), [dispatch]);

  const handleMouseEnter = useCallback(
    (x: number, y: number) => dispatch(mouseEnter({ x, y })),
    [dispatch]
  );

  const handleRemoveZone = useCallback(
    (index: number) => dispatch(removeZone(index)),
    [dispatch]
  );

  return {
    cols,
    rows,
    colGap,
    rowGap,
    padding,
    grid,
    zones,
    currentSelection,
    handleGridChange,
    handleReset,
    handleMouseDown,
    handleMouseUp,
    handleMouseEnter,
    removeZone: handleRemoveZone,
  } as const;
}
