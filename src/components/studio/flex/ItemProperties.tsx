import { ItemPropertiesProps } from "@/utils/types";
import React from "react";
import { X, ChevronRight, ChevronDown } from "lucide-react";

const ItemProperties: React.FC<ItemPropertiesProps> = ({
  item,
  itemNumber,
  updateItemProperty,
  onClose,
}) => {
  const [activeSection, setActiveSection] = React.useState<string>("flex");

  const toggleSection = (section: string) => {
    if (activeSection === section) {
      setActiveSection("");
    } else {
      setActiveSection(section);
    }
  };

  return (
    <div className="absolute top-1/2 left-0 mt-2 p-2 bg-white rounded-lg shadow-lg z-20 w-64 border border-gray-200 max-h-96 overflow-y-auto">
      <div className="sticky top-0 bg-white flex justify-between items-center py-2 px-1 border-b">
        <h3 className="font-semibold text-sm text-gray-800">
          {item.isContainer ? "Container" : `Item ${itemNumber}`} Properties
        </h3>
        <button
          onClick={onClose}
          aria-label="Close properties panel"
          className="text-gray-500 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
        >
          <X size={14} />
        </button>
      </div>

      <div className="space-y-1 mt-1">
        {/* Flex Properties */}
        <div className="rounded-md overflow-hidden border border-gray-100">
          <button
            type="button"
            aria-expanded={activeSection === "flex"}
            className="w-full flex justify-between items-center p-2 bg-gray-50 cursor-pointer hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            onClick={() => toggleSection("flex")}
          >
            <h4 className="text-xs font-medium">Flex Properties</h4>
            {activeSection === "flex" ? (
              <ChevronDown size={14} />
            ) : (
              <ChevronRight size={14} />
            )}
          </button>

          {activeSection === "flex" && (
            <div className="p-2 space-y-3 border-t">
              <div>
                <label className="block text-xs font-medium mb-1 text-gray-700">
                  Flex Grow
                  <span className="text-gray-400 ml-1 font-normal">
                    (how much to grow)
                  </span>
                </label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={item.flexGrow || 0}
                  onChange={(e) =>
                    updateItemProperty(
                      item.id,
                      "flexGrow",
                      parseFloat(e.target.value) || 0
                    )
                  }
                  className="w-full border rounded p-1.5 text-sm focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-1 text-gray-700">
                  Flex Shrink
                  <span className="text-gray-400 ml-1 font-normal">
                    (how much to shrink)
                  </span>
                </label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={item.flexShrink ?? 1}
                  onChange={(e) =>
                    updateItemProperty(
                      item.id,
                      "flexShrink",
                      parseFloat(e.target.value) || 1
                    )
                  }
                  className="w-full border rounded p-1.5 text-sm focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-1 text-gray-700">
                  Flex Basis
                  <span className="text-gray-400 ml-1 font-normal">
                    (initial size)
                  </span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={item.flexBasisValue || ""}
                    onChange={(e) => {
                      const value =
                        e.target.value === "" ? "" : parseFloat(e.target.value);
                      updateItemProperty(item.id, "flexBasisValue", value);
                      if (value !== "") {
                        updateItemProperty(
                          item.id,
                          "flexBasis",
                          `${value}${item.flexBasisUnit || "px"}`
                        );
                      } else {
                        updateItemProperty(item.id, "flexBasis", "auto");
                      }
                    }}
                    className="w-2/3 border rounded p-1.5 text-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="auto"
                  />
                  <select
                    value={item.flexBasisUnit || "px"}
                    onChange={(e) => {
                      updateItemProperty(
                        item.id,
                        "flexBasisUnit",
                        e.target.value
                      );
                      if (item.flexBasisValue !== "") {
                        updateItemProperty(
                          item.id,
                          "flexBasis",
                          `${item.flexBasisValue}${e.target.value}`
                        );
                      }
                    }}
                    className="w-1/3 border rounded p-1.5 text-sm focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="px">px</option>
                    <option value="%">%</option>
                    <option value="em">em</option>
                    <option value="rem">rem</option>
                  </select>
                </div>
              </div>

              {/* <div>
                <label className="block text-xs font-medium mb-1 text-gray-700">
                  Flex Shorthand
                </label>
                <div className="p-2 bg-gray-50 text-xs rounded border border-gray-200">
                  <code>
                    flex: {item.flexGrow ?? 0} {item.flexShrink ?? 1}{" "}
                    {item.flexBasis || "auto"};
                  </code>
                </div>
              </div> */}
            </div>
          )}
        </div>

        {/* Alignment & Order */}
        <div className="rounded-md overflow-hidden border border-gray-100">
          <button
            type="button"
            aria-expanded={activeSection === "alignment"}
            className="w-full flex justify-between items-center p-2 bg-gray-50 cursor-pointer hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            onClick={() => toggleSection("alignment")}
          >
            <h4 className="text-xs font-medium">Alignment & Order</h4>
            {activeSection === "alignment" ? (
              <ChevronDown size={14} />
            ) : (
              <ChevronRight size={14} />
            )}
          </button>

          {activeSection === "alignment" && (
            <div className="p-2 space-y-3 border-t">
              <div>
                <label className="block text-xs font-medium mb-1 text-gray-700">
                  Align Self
                  <span className="text-gray-400 ml-1 font-normal">
                    (cross-axis alignment)
                  </span>
                </label>
                <select
                  value={item.alignSelf || "auto"}
                  onChange={(e) =>
                    updateItemProperty(item.id, "alignSelf", e.target.value)
                  }
                  className="w-full border rounded p-1.5 text-sm focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="auto">auto</option>
                  <option value="flex-start">flex-start</option>
                  <option value="flex-end">flex-end</option>
                  <option value="center">center</option>
                  <option value="baseline">baseline</option>
                  <option value="stretch">stretch</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1 text-gray-700">
                  Order
                  <span className="text-gray-400 ml-1 font-normal">
                    (display order)
                  </span>
                </label>
                <input
                  type="number"
                  value={item.order || 0}
                  onChange={(e) =>
                    updateItemProperty(
                      item.id,
                      "order",
                      parseInt(e.target.value) || 0
                    )
                  }
                  className="w-full border rounded p-1.5 text-sm focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          )}
        </div>

        {/* Dimensions */}
        <div className="rounded-md overflow-hidden border border-gray-100">
          <button
            type="button"
            aria-expanded={activeSection === "dimensions"}
            className="w-full flex justify-between items-center p-2 bg-gray-50 cursor-pointer hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            onClick={() => toggleSection("dimensions")}
          >
            <h4 className="text-xs font-medium">Dimensions</h4>
            {activeSection === "dimensions" ? (
              <ChevronDown size={14} />
            ) : (
              <ChevronRight size={14} />
            )}
          </button>

          {activeSection === "dimensions" && (
            <div className="p-2 space-y-3 border-t">
              <div className="flex justify-between gap-2">
                <div className="w-1/2">
                  <label className="block text-xs font-medium mb-1 text-gray-700">
                    Width
                  </label>
                  <div className="flex gap-1">
                    <input
                      type="number"
                      min="0"
                      value={item.width || ""}
                      onChange={(e) =>
                        updateItemProperty(
                          item.id,
                          "width",
                          e.target.value === ""
                            ? ""
                            : parseFloat(e.target.value)
                        )
                      }
                      className="w-full border rounded p-1.5 text-sm focus:ring-blue-500 focus:border-blue-500"
                      placeholder="auto"
                    />
                    <select
                      value={item.widthUnit || "px"}
                      onChange={(e) =>
                        updateItemProperty(item.id, "widthUnit", e.target.value)
                      }
                      className="border rounded p-1.5 text-xs w-12 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="px">px</option>
                      <option value="%">%</option>
                    </select>
                  </div>
                </div>

                <div className="w-1/2">
                  <label className="block text-xs font-medium mb-1 text-gray-700">
                    Height
                  </label>
                  <div className="flex gap-1">
                    <input
                      type="number"
                      min="0"
                      value={item.height || ""}
                      onChange={(e) =>
                        updateItemProperty(
                          item.id,
                          "height",
                          e.target.value === ""
                            ? ""
                            : parseFloat(e.target.value)
                        )
                      }
                      className="w-full border rounded p-1.5 text-sm focus:ring-blue-500 focus:border-blue-500"
                      placeholder="auto"
                    />
                    <select
                      value={item.heightUnit || "px"}
                      onChange={(e) =>
                        updateItemProperty(
                          item.id,
                          "heightUnit",
                          e.target.value
                        )
                      }
                      className="border rounded p-1.5 text-xs w-12 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="px">px</option>
                      <option value="%">%</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Appearance (if you want to add color controls) */}
        {/* <div className="rounded-md overflow-hidden border border-gray-100">
          <div
            className="flex justify-between items-center p-2 bg-gray-50 cursor-pointer hover:bg-gray-100"
            onClick={() => toggleSection("appearance")}
          >
            <h4 className="text-xs font-medium">Appearance</h4>
            {activeSection === "appearance" ? (
              <ChevronDown size={14} />
            ) : (
              <ChevronRight size={14} />
            )}
          </div>

          {activeSection === "appearance" && (
            <div className="p-2 space-y-3 border-t">
              <div>
                <label className="block text-xs font-medium mb-1 text-gray-700">
                  Background Color
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={item.color || "#cbd5e1"}
                    onChange={(e) =>
                      updateItemProperty(item.id, "color", e.target.value)
                    }
                    className="w-8 h-8 rounded cursor-pointer border"
                  />
                  <input
                    type="text"
                    value={item.color || "#cbd5e1"}
                    onChange={(e) =>
                      updateItemProperty(item.id, "color", e.target.value)
                    }
                    className="border rounded p-1.5 text-sm flex-1 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>
          )}
        </div> */}
      </div>
    </div>
  );
};

export default ItemProperties;
