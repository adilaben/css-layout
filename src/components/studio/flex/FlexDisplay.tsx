import React, { memo } from "react";
import FlexItem from "./FlexItem";
import type { FlexDisplayProps } from "@/utils/types";

const FlexDisplay: React.FC<FlexDisplayProps> = memo(({
  items,
  flexDirection,
  justifyContent,
  alignItems,
  alignContent,
  flexWrap,
  gap,
  padding,
  selectedContainerId,
  handleDragStart,
  handleDragEnter,
  handleDragEnd,
  handleRemoveItem,
  handleToggleGroup,
  updateItemProperty,
  addSubItem,
  findItemById,
  setSelectedContainerId,
}) => {
  const containerStyle: React.CSSProperties = {
    display: "flex",
    flexDirection,
    justifyContent,
    alignItems,
    alignContent,
    flexWrap,
    gap: `${gap}px`,
    padding: `${padding}px`,
    minHeight: "clamp(200px, 35vh, 450px)",
    backgroundColor: "var(--canvas)",
  };

  const isRootSelected = selectedContainerId === null;

  return (
    <section aria-label="Flex layout canvas">
      <div
        style={containerStyle}
        role="list"
        aria-label="Flex container — click to select root"
        onClick={() => setSelectedContainerId(null)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setSelectedContainerId(null);
          }
        }}
        tabIndex={0}
        className={[
          "relative rounded-xl transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
          isRootSelected
            ? "ring-2 ring-sky-500 bg-sky-50 dark:bg-sky-950/20"
            : "border-2 border-dashed border-sky-300 dark:border-sky-700",
        ].join(" ")}
      >
        {items.map((item) => {
          const depthResult = findItemById(items, item.id);
          const depth = depthResult ? depthResult.depth : 0;
          return (
            <FlexItem
              key={item.id}
              item={item}
              depth={depth}
              selectedContainerId={selectedContainerId}
              handleDragStart={handleDragStart}
              handleDragEnter={handleDragEnter}
              handleDragEnd={handleDragEnd}
              handleRemoveItem={handleRemoveItem}
              handleToggleGroup={handleToggleGroup}
              updateItemProperty={updateItemProperty}
              addSubItem={addSubItem}
              setSelectedContainerId={setSelectedContainerId}
            />
          );
        })}

        {items.length === 0 && (
          <div
            role="status"
            aria-live="polite"
            className="absolute inset-0 flex items-center justify-center text-slate-400 dark:text-slate-500 text-sm"
          >
            Add items using the controls above to start building
          </div>
        )}
      </div>
    </section>
  );
});

FlexDisplay.displayName = "FlexDisplay";

export default FlexDisplay;
