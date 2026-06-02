"use client";

import React, { useState, useCallback, useEffect } from "react";
import { generatePositionCode } from "@/utils/codeGenerator";
import type { StudioProps } from "@/utils/types";
import { restrictToParentElement } from "@dnd-kit/modifiers";
import { DndContext, type DragEndEvent, useDraggable, useDroppable } from "@dnd-kit/core";

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

interface ElementPosition {
  top?: number;
  left?: number;
  bottom?: number;
  right?: number;
}

interface PositionElement {
  id: number;
  position: ElementPosition;
}

// ─────────────────────────────────────────────
// Draggable element
// ─────────────────────────────────────────────

const DraggableElement: React.FC<PositionElement> = ({ id, position }) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: `element-${id}`,
  });

  const style: React.CSSProperties = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : {};

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      role="button"
      aria-label={`Draggable element ${id}`}
      className="absolute w-32 h-32 bg-purple-500 rounded-lg flex items-center justify-center text-white font-bold cursor-move select-none"
      style={{
        ...style,
        top: position.top !== undefined ? `${position.top}px` : undefined,
        left: position.left !== undefined ? `${position.left}px` : undefined,
        bottom: position.bottom !== undefined ? `${position.bottom}px` : undefined,
        right: position.right !== undefined ? `${position.right}px` : undefined,
      }}
    >
      Element {id}
    </div>
  );
};

// ─────────────────────────────────────────────
// Studio
// ─────────────────────────────────────────────

const PositionStudio: React.FC<StudioProps> = ({ outputFormat, onCodeGenerate }) => {
  const [elements, setElements] = useState<PositionElement[]>([
    { id: 1, position: { top: 4, left: 4 } },
    { id: 2, position: { top: 50, left: 50 } },
    { id: 3, position: { bottom: 4, right: 4 } },
  ]);

  useEffect(() => {
    const raw = generatePositionCode({ elements }, outputFormat);
    // Normalise to the shape onCodeGenerate expects
    if (typeof raw === "string") {
      onCodeGenerate(raw);
    } else {
      onCodeGenerate({ css: raw.css, html: raw.html, jsx: raw.html });
    }
  }, [elements, outputFormat, onCodeGenerate]);

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, delta } = event;
    const elementId = Number(String(active.id).split("-")[1]);

    setElements((prev) =>
      prev.map((el) => {
        if (el.id !== elementId) return el;
        const pos = { ...el.position };
        if (pos.top !== undefined) pos.top = pos.top + delta.y;
        if (pos.left !== undefined) pos.left = pos.left + delta.x;
        if (pos.bottom !== undefined) pos.bottom = pos.bottom - delta.y;
        if (pos.right !== undefined) pos.right = pos.right - delta.x;
        return { ...el, position: pos };
      })
    );
  }, []);

  const { setNodeRef } = useDroppable({ id: "position-canvas" });

  return (
    <div className="space-y-6">
      <DndContext modifiers={[restrictToParentElement]} onDragEnd={handleDragEnd}>
        <div
          ref={setNodeRef}
          role="region"
          aria-label="Position canvas — drag elements to reposition"
          className="border-2 border-purple-200 p-4 h-[400px] rounded-lg relative bg-purple-50"
        >
          {elements.map((element) => (
            <DraggableElement key={element.id} id={element.id} position={element.position} />
          ))}
        </div>
      </DndContext>
    </div>
  );
};

export default PositionStudio;
