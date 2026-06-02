import { ItemPropertiesProps } from "@/utils/types";
import React from "react";
import { X, ChevronRight, ChevronDown } from "lucide-react";

const inputCls = "w-full border border-slate-200 dark:border-slate-600 rounded-lg p-1.5 text-sm bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent";
const selectCls = "border border-slate-200 dark:border-slate-600 rounded-lg p-1.5 text-sm bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-400";
const labelCls = "block text-xs font-semibold mb-1 text-slate-600 dark:text-slate-400";
const mutedCls = "text-slate-400 dark:text-slate-500 ml-1 font-normal";

const ItemProperties: React.FC<ItemPropertiesProps> = ({ item, itemNumber, updateItemProperty, onClose }) => {
  const [activeSection, setActiveSection] = React.useState<string>("flex");

  const toggleSection = (section: string) =>
    setActiveSection((prev) => (prev === section ? "" : section));

  const AccordionHeader = ({ id, label }: { id: string; label: string }) => (
    <button
      type="button"
      aria-expanded={activeSection === id}
      className="w-full flex justify-between items-center px-3 py-2 bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
      onClick={() => toggleSection(id)}
    >
      <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{label}</span>
      {activeSection === id
        ? <ChevronDown size={13} className="text-sky-500" />
        : <ChevronRight size={13} className="text-slate-400 dark:text-slate-500" />
      }
    </button>
  );

  return (
    <div className="absolute top-1/2 left-0 mt-2 p-0 bg-white dark:bg-slate-900 rounded-xl shadow-xl z-20 w-64 border border-slate-200 dark:border-slate-700 max-h-96 overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 bg-white dark:bg-slate-900 flex justify-between items-center py-2.5 px-3 border-b border-slate-100 dark:border-slate-700">
        <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100">
          {item.isContainer ? "Container" : `Item ${itemNumber}`} Properties
        </h3>
        <button
          onClick={onClose}
          aria-label="Close properties panel"
          className="text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <X size={14} />
        </button>
      </div>

      <div className="divide-y divide-slate-100 dark:divide-slate-700/50">
        {/* Flex Properties */}
        <div>
          <AccordionHeader id="flex" label="Flex Properties" />
          {activeSection === "flex" && (
            <div className="p-3 space-y-3 bg-white dark:bg-slate-900">
              <div>
                <label className={labelCls}>
                  Flex Grow <span className={mutedCls}>(how much to grow)</span>
                </label>
                <input type="number" min="0" step="1" value={item.flexGrow || 0}
                  onChange={(e) => updateItemProperty(item.id, "flexGrow", parseFloat(e.target.value) || 0)}
                  className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>
                  Flex Shrink <span className={mutedCls}>(how much to shrink)</span>
                </label>
                <input type="number" min="0" step="1" value={item.flexShrink ?? 1}
                  onChange={(e) => updateItemProperty(item.id, "flexShrink", parseFloat(e.target.value) || 1)}
                  className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>
                  Flex Basis <span className={mutedCls}>(initial size)</span>
                </label>
                <div className="flex gap-2">
                  <input type="number" value={item.flexBasisValue || ""}
                    onChange={(e) => {
                      const value = e.target.value === "" ? "" : parseFloat(e.target.value);
                      updateItemProperty(item.id, "flexBasisValue", value);
                      if (value !== "") {
                        updateItemProperty(item.id, "flexBasis", `${value}${item.flexBasisUnit || "px"}`);
                      } else {
                        updateItemProperty(item.id, "flexBasis", "auto");
                      }
                    }}
                    className={`w-2/3 ${inputCls}`} placeholder="auto" />
                  <select value={item.flexBasisUnit || "px"}
                    onChange={(e) => {
                      updateItemProperty(item.id, "flexBasisUnit", e.target.value);
                      if (item.flexBasisValue !== "")
                        updateItemProperty(item.id, "flexBasis", `${item.flexBasisValue}${e.target.value}`);
                    }}
                    className={`w-1/3 ${selectCls}`}>
                    <option value="px">px</option>
                    <option value="%">%</option>
                    <option value="em">em</option>
                    <option value="rem">rem</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Alignment & Order */}
        <div>
          <AccordionHeader id="alignment" label="Alignment & Order" />
          {activeSection === "alignment" && (
            <div className="p-3 space-y-3 bg-white dark:bg-slate-900">
              <div>
                <label className={labelCls}>
                  Align Self <span className={mutedCls}>(cross-axis alignment)</span>
                </label>
                <select value={item.alignSelf || "auto"}
                  onChange={(e) => updateItemProperty(item.id, "alignSelf", e.target.value)}
                  className={`w-full ${selectCls}`}>
                  <option value="auto">auto</option>
                  <option value="flex-start">flex-start</option>
                  <option value="flex-end">flex-end</option>
                  <option value="center">center</option>
                  <option value="baseline">baseline</option>
                  <option value="stretch">stretch</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>
                  Order <span className={mutedCls}>(display order)</span>
                </label>
                <input type="number" value={item.order || 0}
                  onChange={(e) => updateItemProperty(item.id, "order", parseInt(e.target.value) || 0)}
                  className={inputCls} />
              </div>
            </div>
          )}
        </div>

        {/* Dimensions */}
        <div>
          <AccordionHeader id="dimensions" label="Dimensions" />
          {activeSection === "dimensions" && (
            <div className="p-3 space-y-3 bg-white dark:bg-slate-900">
              <div className="flex justify-between gap-2">
                <div className="w-1/2">
                  <label className={labelCls}>Width</label>
                  <div className="flex gap-1">
                    <input type="number" min="0" value={item.width || ""}
                      onChange={(e) => updateItemProperty(item.id, "width", e.target.value === "" ? "" : parseFloat(e.target.value))}
                      className={`flex-1 ${inputCls}`} placeholder="auto" />
                    <select value={item.widthUnit || "px"}
                      onChange={(e) => updateItemProperty(item.id, "widthUnit", e.target.value)}
                      className={`w-12 ${selectCls} text-xs`}>
                      <option value="px">px</option>
                      <option value="%">%</option>
                    </select>
                  </div>
                </div>
                <div className="w-1/2">
                  <label className={labelCls}>Height</label>
                  <div className="flex gap-1">
                    <input type="number" min="0" value={item.height || ""}
                      onChange={(e) => updateItemProperty(item.id, "height", e.target.value === "" ? "" : parseFloat(e.target.value))}
                      className={`flex-1 ${inputCls}`} placeholder="auto" />
                    <select value={item.heightUnit || "px"}
                      onChange={(e) => updateItemProperty(item.id, "heightUnit", e.target.value)}
                      className={`w-12 ${selectCls} text-xs`}>
                      <option value="px">px</option>
                      <option value="%">%</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ItemProperties;
