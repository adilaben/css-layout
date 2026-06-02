import React, { useState, useCallback, memo } from "react";
import { Trash2, Settings, Layers, Plus, Grip } from "lucide-react";
import ItemProperties from "./ItemProperties";
import type { FlexItemProps } from "@/utils/types";

const FlexItem: React.FC<FlexItemProps> = memo(({
  item,
  depth,
  selectedContainerId,
  handleDragStart,
  handleDragEnter,
  handleDragEnd,
  handleRemoveItem,
  handleToggleGroup,
  updateItemProperty,
  addSubItem,
  setSelectedContainerId,
}) => {
  const [showProperties, setShowProperties] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const itemNumber = item.id.split("-").pop() ?? item.id;

  const getItemStyle = useCallback((): React.CSSProperties => {
    const style: React.CSSProperties = {
      backgroundColor: item.color || "#94a3b8",
      position: "relative",
      boxSizing: "border-box",
      transition: "all 0.2s ease",
    };

    if (item.flexGrow !== undefined) style.flexGrow = item.flexGrow;
    if (item.flexShrink !== undefined) style.flexShrink = item.flexShrink;
    if (item.flexBasis !== undefined) style.flexBasis = item.flexBasis;
    if (item.alignSelf && item.alignSelf !== "auto") style.alignSelf = item.alignSelf;
    if (item.order !== undefined) style.order = item.order;
    if (item.width !== undefined && item.width !== "")
      style.width = `${item.width}${item.widthUnit ?? "px"}`;
    if (item.height !== undefined && item.height !== "")
      style.height = `${item.height}${item.heightUnit ?? "px"}`;

    return style;
  }, [item]);

  const getContainerStyle = useCallback((): React.CSSProperties => {
    if (!item.isContainer) return {};
    return {
      display: "flex",
      flexDirection: item.flexDirection ?? "row",
      justifyContent: item.justifyContent ?? "flex-start",
      alignItems: item.alignItems ?? "stretch",
      flexWrap: item.flexWrap ?? "nowrap",
      gap: `${item.gap ?? 0}px`,
      padding: `${item.padding ?? 0}px`,
      minHeight: item.childItems?.length ? undefined : "80px",
    };
  }, [item]);

  const combinedStyle: React.CSSProperties = {
    ...getItemStyle(),
    ...getContainerStyle(),
  };

  const isSelected = item.isContainer && selectedContainerId === item.id;

  const getFlexInfo = () => {
    const parts: string[] = [];
    if (item.flexGrow) parts.push(`grow: ${item.flexGrow}`);
    if (item.flexShrink !== undefined && item.flexShrink !== 1)
      parts.push(`shrink: ${item.flexShrink}`);
    if (item.flexBasis && item.flexBasis !== "auto")
      parts.push(`basis: ${item.flexBasis}`);
    if (item.order) parts.push(`order: ${item.order}`);
    if (item.alignSelf && item.alignSelf !== "auto")
      parts.push(`align-self: ${item.alignSelf}`);
    return parts.join(" | ");
  };

  const handleContainerClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (item.isContainer) setSelectedContainerId(item.id);
    },
    [item.id, item.isContainer, setSelectedContainerId]
  );

  const handleContainerKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if ((e.key === "Enter" || e.key === " ") && item.isContainer) {
        e.preventDefault();
        e.stopPropagation();
        setSelectedContainerId(item.id);
      }
    },
    [item.id, item.isContainer, setSelectedContainerId]
  );

  const label = item.isContainer ? `Container ${itemNumber}` : `Item ${itemNumber}`;

  return (
    <div
      draggable
      onDragStart={(e) => handleDragStart(e, item.id)}
      onDragEnter={(e) => handleDragEnter(e, item.id)}
      onDragEnd={handleDragEnd}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleContainerClick}
      onKeyDown={handleContainerKeyDown}
      role={item.isContainer ? "button" : "listitem"}
      tabIndex={item.isContainer ? 0 : undefined}
      aria-label={label}
      aria-selected={isSelected}
      className={[
        "min-w-10 min-h-10 rounded-lg shadow-md transition-all relative",
        item.isContainer && !isSelected ? "border-2 border-dashed border-sky-400 dark:border-sky-600" : "",
        isHovered ? "ring-2 ring-sky-400 dark:ring-sky-500" : "",
        isSelected ? "ring-2 ring-sky-500 bg-sky-50/80 dark:bg-sky-950/30" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={combinedStyle}
      data-item-id={item.id}
    >
      {/* Item action toolbar */}
      <div
        className={`absolute top-2 right-2 flex gap-1 transition-opacity z-10 bg-white/90 dark:bg-slate-800/90 rounded-lg p-1 backdrop-blur-sm shadow-sm ${
          isHovered ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        role="toolbar"
        aria-label={`Actions for ${label}`}
      >
        <button
          onClick={(e) => { e.stopPropagation(); setShowProperties(!showProperties); }}
          aria-label="Toggle item properties"
          className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-400 text-slate-600 dark:text-slate-300"
        >
          <Settings size={14} />
        </button>

        {depth < 2 && (
          <button
            onClick={(e) => { e.stopPropagation(); handleToggleGroup(item.id); }}
            aria-label={item.isContainer ? "Convert to item" : "Convert to container"}
            className={`p-1 rounded focus:outline-none focus:ring-2 focus:ring-sky-400 ${
              item.isContainer
                ? "bg-sky-100 dark:bg-sky-900/50 hover:bg-sky-200 dark:hover:bg-sky-800 text-sky-700 dark:text-sky-300"
                : "hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300"
            }`}
          >
            <Layers size={14} />
          </button>
        )}

        {item.isContainer && depth < 2 && (
          <button
            onClick={(e) => { e.stopPropagation(); addSubItem(item.id); }}
            aria-label="Add child item"
            className="bg-emerald-100 dark:bg-emerald-900/50 p-1 rounded hover:bg-emerald-200 dark:hover:bg-emerald-800 text-emerald-700 dark:text-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          >
            <Plus size={14} />
          </button>
        )}

        <button
          onClick={(e) => { e.stopPropagation(); handleRemoveItem(item.id); }}
          aria-label={`Remove ${label}`}
          className="bg-red-100 dark:bg-red-900/50 p-1 rounded hover:bg-red-200 dark:hover:bg-red-800 text-red-600 dark:text-red-400 focus:outline-none focus:ring-2 focus:ring-red-400"
        >
          <Trash2 size={14} />
        </button>
      </div>

      {/* Drag handle */}
      <div
        className="absolute top-2 left-2 opacity-40 cursor-grab active:cursor-grabbing text-white"
        aria-hidden="true"
      >
        <Grip size={14} />
      </div>

      {/* Item properties panel */}
      {showProperties && (
        <ItemProperties
          item={item}
          itemNumber={itemNumber}
          updateItemProperty={updateItemProperty}
          onClose={() => setShowProperties(false)}
        />
      )}

      {/* Leaf item content */}
      {!item.isContainer && (
        <div className="h-full w-full flex flex-col items-center justify-center text-xs font-semibold p-4 text-slate-900">
          <div className="drop-shadow">{label}</div>
          {getFlexInfo() && (
            <div className="mt-1 text-white/80 text-[10px] max-w-full overflow-hidden text-ellipsis text-center">
              {getFlexInfo()}
            </div>
          )}
        </div>
      )}

      {/* Container children */}
      {item.isContainer && (
        <div className="w-full h-full" style={getContainerStyle()}>
          {item.childItems?.length ? (
            <>
              <div className="absolute top-0 left-0 right-0 h-6 flex items-center justify-center text-[10px] text-white/70 bg-black/20 rounded-t-lg pointer-events-none">
                Container {itemNumber}
              </div>
              {item.childItems.map((childItem) => (
                <FlexItem
                  key={childItem.id}
                  item={childItem}
                  depth={depth + 1}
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
              ))}
            </>
          ) : (
            <div className="h-full w-full flex items-center justify-center text-xs text-white/70 italic">
              Empty container — add items
            </div>
          )}
        </div>
      )}
    </div>
  );
});

FlexItem.displayName = "FlexItem";

export default FlexItem;
