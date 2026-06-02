"use client";

import React, { useEffect } from "react";
import "@/app/style.css";
import type { StudioProps } from "@/utils/types";
import { generateFlexboxCode } from "@/utils/codeGenerator";
import FlexControls from "./flex/FlexControls";
import FlexDisplay from "./flex/FlexDisplay";
import { useFlexStudio } from "@/hooks/useFlexStudio";

const FlexStudio: React.FC<StudioProps> = ({ outputFormat, onCodeGenerate }) => {
  const {
    items,
    flexDirection,
    justifyContent,
    alignItems,
    alignContent,
    flexWrap,
    gap,
    padding,
    selectedContainerId,
    activeFlexDirection,
    activeJustifyContent,
    activeAlignItems,
    activeAlignContent,
    activeFlexWrap,
    activeGap,
    activePadding,
    setFlexDirection,
    setJustifyContent,
    setAlignItems,
    setAlignContent,
    setFlexWrap,
    setGap,
    setPadding,
    handleAddItem,
    handleRemoveItem,
    handleToggleGroup,
    handleReset,
    handleDragStart,
    handleDragEnter,
    handleDragEnd,
    updateItemProperty,
    addSubItem,
    findItemById,
    setSelectedContainerId,
  } = useFlexStudio();

  useEffect(() => {
    const code = generateFlexboxCode(
      { flexDirection, justifyContent, alignItems, alignContent, flexWrap, gap, padding, items },
      outputFormat
    );
    onCodeGenerate(code);
  }, [
    flexDirection,
    justifyContent,
    alignItems,
    alignContent,
    flexWrap,
    gap,
    padding,
    items,
    outputFormat,
    onCodeGenerate,
  ]);

  return (
    <div className="space-y-6">
      <FlexControls
        flexDirection={activeFlexDirection}
        justifyContent={activeJustifyContent}
        alignItems={activeAlignItems}
        alignContent={activeAlignContent}
        flexWrap={activeFlexWrap}
        gap={activeGap}
        padding={activePadding}
        selectedContainerId={selectedContainerId}
        findItemById={findItemById}
        items={items}
        setFlexDirection={setFlexDirection}
        setJustifyContent={setJustifyContent}
        setAlignItems={setAlignItems}
        setAlignContent={setAlignContent}
        setFlexWrap={setFlexWrap}
        setGap={setGap}
        setPadding={setPadding}
        handleAddItem={handleAddItem}
        handleReset={handleReset}
      />
      <FlexDisplay
        items={items}
        flexDirection={flexDirection}
        justifyContent={justifyContent}
        alignItems={alignItems}
        alignContent={alignContent}
        flexWrap={flexWrap}
        gap={gap}
        padding={padding}
        activeFlexDirection={activeFlexDirection}
        activeJustifyContent={activeJustifyContent}
        activeAlignItems={activeAlignItems}
        activeAlignContent={activeAlignContent}
        activeFlexWrap={activeFlexWrap}
        handleDragStart={handleDragStart}
        handleDragEnter={handleDragEnter}
        handleDragEnd={handleDragEnd}
        handleRemoveItem={handleRemoveItem}
        handleToggleGroup={handleToggleGroup}
        updateItemProperty={updateItemProperty}
        addSubItem={addSubItem}
        findItemById={findItemById}
        setSelectedContainerId={setSelectedContainerId}
        selectedContainerId={selectedContainerId}
      />
    </div>
  );
};

export default FlexStudio;
