import { CSSProperties } from "react";
import {
  FlexboxProps,
  FlexContainer,
  GridProps,
  OutputFormat,
  PositionProps,
  Zone,
} from "./types";

interface EnhancedFlexboxProps extends FlexboxProps {
  items: FlexContainer[];
  padding?: number;
}

const tailwindMap = {
  justifyContent: {
    "flex-start": "justify-start",
    "flex-end": "justify-end",
    center: "justify-center",
    "space-between": "justify-between",
    "space-around": "justify-around",
    "space-evenly": "justify-evenly",
  },
  alignItems: {
    "flex-start": "items-start",
    "flex-end": "items-end",
    center: "items-center",
    stretch: "items-stretch",
    baseline: "items-baseline",
  },
  flexDirection: {
    row: "flex-row",
    column: "flex-col",
    "row-reverse": "flex-row-reverse",
    "column-reverse": "flex-col-reverse",
  },
  flexWrap: {
    nowrap: "flex-nowrap",
    wrap: "flex-wrap",
    "wrap-reverse": "flex-wrap-reverse",
  },
  alignSelf: {
    "flex-start": "self-start",
    "flex-end": "self-end",
    center: "self-center",
    stretch: "self-stretch",
    baseline: "self-baseline",
    auto: "self-auto",
  },
};

const bootstrapMap = {
  flexDirection: {
    row: "flex-row",
    column: "flex-column",
    "row-reverse": "flex-row-reverse",
    "column-reverse": "flex-column-reverse",
  },
  justifyContent: {
    "flex-start": "justify-content-start",
    "flex-end": "justify-content-end",
    center: "justify-content-center",
    "space-between": "justify-content-between",
    "space-around": "justify-content-around",
    "space-evenly": "justify-content-evenly",
  },
  alignItems: {
    "flex-start": "align-items-start",
    "flex-end": "align-items-end",
    center: "align-items-center",
    stretch: "align-items-stretch",
    baseline: "align-items-baseline",
  },
  flexWrap: {
    nowrap: "flex-nowrap",
    wrap: "flex-wrap",
    "wrap-reverse": "flex-wrap-reverse",
  },
  alignSelf: {
    "flex-start": "align-self-start",
    "flex-end": "align-self-end",
    center: "align-self-center",
    stretch: "align-self-stretch",
    baseline: "align-self-baseline",
    auto: "align-self-auto",
  },
};

export const generateFlexboxCode = (
  props: EnhancedFlexboxProps,
  format: OutputFormat
):
  | { html: string; jsx: string }
  | { css: string; html: string; jsx: string } => {
  const {
    flexDirection = "row",
    justifyContent = "flex-start",
    alignItems = "stretch",
    alignContent = "normal",
    flexWrap = "nowrap",
    gap = 0,
    padding = 0,
    items,
  } = props;

  const generateNestedItems = (
    items: FlexContainer[],
    isJsx: boolean,
    format: OutputFormat,
    indentLevel: number = 1
  ): string => {
    return items
      .map((item) => {
        const indent = "  ".repeat(indentLevel);
        let itemClasses = "";
        const itemNum = item.id.split("-").pop();

        if (format === "tailwind") {
          itemClasses = [
            item.isContainer ? "flex" : "",
            item.isContainer &&
            item.flexDirection &&
            item.flexDirection !== "row"
              ? tailwindMap.flexDirection[item.flexDirection]
              : "",
            item.isContainer &&
            item.justifyContent &&
            item.justifyContent !== "flex-start"
              ? tailwindMap.justifyContent[item.justifyContent]
              : "",
            item.isContainer && item.alignItems && item.alignItems !== "stretch"
              ? tailwindMap.alignItems[item.alignItems]
              : "",
            item.isContainer && item.flexWrap && item.flexWrap !== "nowrap"
              ? tailwindMap.flexWrap[item.flexWrap]
              : "",
            item.isContainer && item.gap !== 0 ? `gap-${item.gap}` : "",
            item.isContainer && item.padding !== 0 ? `p-${item.padding}` : "",
            item.flexGrow !== undefined && item.flexGrow !== 0
              ? `flex-grow-[${item.flexGrow}]`
              : "",
            item.flexShrink !== undefined && item.flexShrink !== 1
              ? `flex-shrink-[${item.flexShrink}]`
              : "",
            item.flexBasis && item.flexBasis !== "auto"
              ? `basis-[${item.flexBasis}]`
              : "",
            item.order !== undefined && item.order !== 0
              ? `order-${item.order}`
              : "",
            item.alignSelf && item.alignSelf !== "auto"
              ? tailwindMap.alignSelf[item.alignSelf]
              : "",
            item.width && item.widthUnit
              ? `w-[${item.width}${item.widthUnit}]`
              : "",
            item.height && item.heightUnit
              ? `h-[${item.height}${item.heightUnit}]`
              : "",
            // item.color ? `bg-[${item.color}]` : "",
          ]
            .filter(Boolean)
            .join(" ");
        } else if (format === "bootstrap") {
          itemClasses = [
            item.isContainer ? "d-flex" : "",
            item.isContainer &&
            item.flexDirection &&
            item.flexDirection !== "row"
              ? bootstrapMap.flexDirection[item.flexDirection]
              : "",
            item.isContainer &&
            item.justifyContent &&
            item.justifyContent !== "flex-start"
              ? bootstrapMap.justifyContent[item.justifyContent]
              : "",
            item.isContainer && item.alignItems && item.alignItems !== "stretch"
              ? bootstrapMap.alignItems[item.alignItems]
              : "",
            item.isContainer && item.flexWrap && item.flexWrap !== "nowrap"
              ? bootstrapMap.flexWrap[item.flexWrap]
              : "",
            item.isContainer && item.gap !== 0 ? `g-${item.gap}` : "",
            item.isContainer && item.padding !== 0 ? `p-${item.padding}` : "",
            item.flexGrow !== undefined && item.flexGrow !== 0
              ? `flex-grow-${item.flexGrow}`
              : "",
            item.flexShrink !== undefined && item.flexShrink !== 1
              ? `flex-shrink-${item.flexShrink}`
              : "",
            item.order !== undefined && item.order !== 0
              ? `order-${item.order}`
              : "",
            item.alignSelf && item.alignSelf !== "auto"
              ? bootstrapMap.alignSelf[item.alignSelf]
              : "",
          ]
            .filter(Boolean)
            .join(" ");
        } else if (format === "css") {
          itemClasses = item.isContainer
            ? `container-${itemNum}`
            : `item-${itemNum}`;
        }

        const content =
          item.isContainer && item.childItems?.length
            ? generateNestedItems(
                item.childItems,
                isJsx,
                format,
                indentLevel + 1
              )
            : `${
                isJsx
                  ? `{/* Item ${itemNum} content */}`
                  : `<!-- Item ${itemNum} content -->`
              }`;
        return `${indent}<div${
          itemClasses.length ? (isJsx ? ' className="' : ' class="') : ""
        }${itemClasses}>${
          item.isContainer && item.childItems?.length
            ? "\n" + content + "\n" + indent
            : content
        }</div>`;
      })
      .join("\n");
  };

  if (format === "tailwind") {
    const containerClasses = [
      "flex",
      flexDirection !== "row" ? tailwindMap.flexDirection[flexDirection] : "",
      justifyContent !== "flex-start"
        ? tailwindMap.justifyContent[justifyContent]
        : "",
      alignItems !== "stretch" ? tailwindMap.alignItems[alignItems] : "",
      flexWrap !== "nowrap" ? tailwindMap.flexWrap[flexWrap] : "",
      gap !== 0 ? `gap-${gap}` : "",
      padding !== 0 ? `p-${padding}` : "",
    ].filter(Boolean);

    const html = `<div ${
      containerClasses.length && `class="${containerClasses.join(" ")}"`
    }>\n${generateNestedItems(items, false, "tailwind")}\n</div>`;
    const jsx = `<div ${
      containerClasses.length && `className="${containerClasses.join(" ")}"`
    }>\n${generateNestedItems(items, true, "tailwind")}\n</div>`;

    return { html, jsx };
  }

  if (format === "bootstrap") {
    const containerClasses = [
      "d-flex",
      flexDirection !== "row" ? bootstrapMap.flexDirection[flexDirection] : "",
      justifyContent !== "flex-start"
        ? bootstrapMap.justifyContent[justifyContent]
        : "",
      alignItems !== "stretch" ? bootstrapMap.alignItems[alignItems] : "",
      flexWrap !== "nowrap" ? bootstrapMap.flexWrap[flexWrap] : "",
      gap !== 0 ? `g-${gap}` : "",
      padding !== 0 ? `p-${padding}` : "",
    ].filter(Boolean);

    const html = `<div class="${containerClasses.join(
      " "
    )}">\n${generateNestedItems(items, false, "bootstrap")}\n</div>`;
    const jsx = `<div className="${containerClasses.join(
      " "
    )}">\n${generateNestedItems(items, true, "bootstrap")}\n</div>`;

    return { html, jsx };
  }

  const containerStyles: CSSProperties = {
    display: "flex",
    ...(flexDirection !== "row" && { flexDirection }),
    ...(justifyContent !== "flex-start" && { justifyContent }),
    ...(alignItems !== "stretch" && { alignItems }),
    ...(alignContent !== "normal" && { alignContent }),
    ...(flexWrap !== "nowrap" && { flexWrap }),
    ...(gap !== 0 && { gap: `${gap}px` }),
    ...(padding !== 0 && { padding: `${padding}px` }),
  };

  const containerCSS = `  .container {\n${Object.entries(containerStyles)
    .map(
      ([key, value]) =>
        `    ${key.replace(/([A-Z])/g, "-$1").toLowerCase()}: ${value};`
    )
    .join("\n")}\n  }`;

  const generateItemCSS = (items: FlexContainer[]): string => {
    return items
      .map((item) => {
        let css = "";
        const itemNum = item.id.split("-").pop();

        if (item.isContainer && item.childItems?.length) {
          const nestedStyles: CSSProperties = {
            display: "flex",
            ...(item.flexDirection &&
              item.flexDirection !== "row" && {
                flexDirection: item.flexDirection,
              }),
            ...(item.justifyContent &&
              item.justifyContent !== "flex-start" && {
                justifyContent: item.justifyContent,
              }),
            ...(item.alignItems &&
              item.alignItems !== "stretch" && { alignItems: item.alignItems }),
            ...(item.flexWrap &&
              item.flexWrap !== "nowrap" && { flexWrap: item.flexWrap }),
            ...(item.gap && item.gap !== 0 && { gap: `${item.gap}px` }),
            ...(item.padding &&
              item.padding !== 0 && { padding: `${item.padding}px` }),
          };
          css += `  .container-${itemNum} {\n${Object.entries(nestedStyles)
            .map(
              ([key, value]) =>
                `    ${key.replace(/([A-Z])/g, "-$1").toLowerCase()}: ${value};`
            )
            .join("\n")}\n  }\n\n`;
          css += generateItemCSS(item.childItems);
        } else {
          const itemStyles: CSSProperties = {
            ...(item.flexGrow !== undefined &&
              item.flexGrow !== 0 && { flexGrow: item.flexGrow }),
            ...(item.flexShrink !== undefined &&
              item.flexShrink !== 1 && { flexShrink: item.flexShrink }),
            ...(item.flexBasis &&
              item.flexBasis !== "auto" && { flexBasis: item.flexBasis }),
            ...(item.order !== undefined &&
              item.order !== 0 && { order: item.order }),
            ...(item.alignSelf &&
              item.alignSelf !== "auto" && { alignSelf: item.alignSelf }),
            ...(item.width &&
              item.widthUnit && { width: `${item.width}${item.widthUnit}` }),
            ...(item.height &&
              item.heightUnit && {
                height: `${item.height}${item.heightUnit}`,
              }),
            // ...(item.color && { backgroundColor: item.color }),
          };
          if (Object.keys(itemStyles).length > 0) {
            css += `  .item-${itemNum} {\n${Object.entries(itemStyles)
              .map(
                ([key, value]) =>
                  `    ${key
                    .replace(/([A-Z])/g, "-$1")
                    .toLowerCase()}: ${value};`
              )
              .join("\n")}\n  }\n\n`;
          }
        }
        return css;
      })
      .join("");
  };

  const css = `<style>\n${containerCSS}\n\n${generateItemCSS(items)}</style>`;
  const html = `<div class="container">\n${generateNestedItems(
    items,
    false,
    "css"
  )}\n</div>`;
  const jsx = `<div className="container">\n${generateNestedItems(
    items,
    true,
    "css"
  )}\n</div>`;

  return { css, html, jsx };
};

export const generateGridCode = (
  props: GridProps,
  format: OutputFormat
):
  | { html: string; jsx: string }
  | { css: string; html: string; jsx: string } => {
  // Sort zones to maintain correct spatial positioning
  const sortedZones = [...props.zones].sort((a, b) => {
    // Primary sort by y-coordinate (row)
    if (a.start.y !== b.start.y) return a.start.y - b.start.y;
    // Secondary sort by x-coordinate (column)
    return a.start.x - b.start.x;
  });

  if (format === "tailwind") {
    const containerClasses = [
      "grid",
      `grid-cols-${props.columns}`,
      `grid-rows-${props.rows}`,
      `gap-x-${props.rowGap}`,
      `gap-y-${props.colGap}`,
      `p-${props.padding}`,
    ];

    const items = sortedZones
      .map((zone) => {
        const colStart = zone.start.x + 1;
        const rowStart = zone.start.y + 1;
        const colSpan = zone.end.x - zone.start.x + 1;
        const rowSpan = zone.end.y - zone.start.y + 1;
        return `  <div className="col-start-${colStart} row-start-${rowStart} col-span-${colSpan} row-span-${rowSpan}">\n    {/* Element ${
          props.zones.indexOf(zone) + 1
        } content */}\n  </div>`;
      })
      .join("\n");

    const html = `<div class="${containerClasses.join(" ")}">\n${sortedZones
      .map((zone) => {
        const colStart = zone.start.x + 1;
        const rowStart = zone.start.y + 1;
        const colSpan = zone.end.x - zone.start.x + 1;
        const rowSpan = zone.end.y - zone.start.y + 1;
        return `  <div class="col-start-${colStart} row-start-${rowStart} col-span-${colSpan} row-span-${rowSpan}">\n    <!-- Element ${
          props.zones.indexOf(zone) + 1
        } content -->\n  </div>`;
      })
      .join("\n")}\n</div>`;

    const jsx = `<div className="${containerClasses.join(
      " "
    )}">\n${items}\n</div>`;

    return { html, jsx };
  }

  if (format === "bootstrap") {
    const containerClasses = ["container"];
    if (props.padding) {
      containerClasses.push(`p-${props.padding}`);
    }

    // Group zones by their actual row position
    const zonesByRow: { [key: number]: { zone: Zone; index: number }[] } = {};
    props.zones.forEach((zone, index) => {
      const rowNum = zone.start.y;
      if (!zonesByRow[rowNum]) zonesByRow[rowNum] = [];
      zonesByRow[rowNum].push({ zone, index });
    });

    // Sort rows by their row number
    const sortedRowNumbers = Object.keys(zonesByRow)
      .map(Number)
      .sort((a, b) => a - b);

    // Generate rows with zones sorted by their x-coordinate within each row
    const generateRowContent = (isJsx: boolean) => {
      return sortedRowNumbers
        .map((rowNum) => {
          // Sort zones in this row by x-coordinate
          const sortedRowZones = zonesByRow[rowNum]
            .sort((a, b) => a.zone.start.x - b.zone.start.x)
            .map(({ zone, index }) => {
              const colSpan = zone.end.x - zone.start.x + 1;
              const colWidth = Math.min(
                Math.round((colSpan / props.columns) * 12),
                12
              );
              const elementContent = isJsx
                ? `{/* Element ${index + 1} content */}`
                : `<!-- Element ${index + 1} content -->`;

              return isJsx
                ? `    <div className="col-md-${colWidth}">\n      ${elementContent}\n    </div>`
                : `    <div class="col-md-${colWidth}">\n      ${elementContent}\n    </div>`;
            })
            .join("\n");

          return isJsx
            ? `  <div className="row g-${props.colGap}">\n${sortedRowZones}\n  </div>`
            : `  <div class="row g-${props.colGap}">\n${sortedRowZones}\n  </div>`;
        })
        .join("\n");
    };

    const htmlRows = generateRowContent(false);
    const jsxRows = generateRowContent(true);

    const html = `<div class="${containerClasses.join(
      " "
    )}">\n${htmlRows}\n</div>`;
    const jsx = `<div className="${containerClasses.join(
      " "
    )}">\n${jsxRows}\n</div>`;

    return { html, jsx };
  }

  const styles: CSSProperties = {
    display: "grid",
    gridTemplateColumns: `repeat(${props.columns}, 1fr)`,
    gridTemplateRows: `repeat(${props.rows}, 1fr)`,
    columnGap: `${props.colGap}px`,
    rowGap: `${props.rowGap}px`,
    padding: `${props.padding}px`,
  };

  const containerCSS = `  .grid-container {\n${Object.entries(styles)
    .map(
      ([key, value]) =>
        `    ${key.replace(/([A-Z])/g, "-$1").toLowerCase()}: ${value};`
    )
    .join("\n")}\n  }`;

  const itemsCSS = sortedZones
    .map((zone) => {
      const colStart = zone.start.x + 1;
      const rowStart = zone.start.y + 1;
      const colSpan = zone.end.x - zone.start.x + 1;
      const rowSpan = zone.end.y - zone.start.y + 1;
      return `  .grid-item-${
        props.zones.indexOf(zone) + 1
      } {\n    grid-area:  ${rowStart} / ${colStart} / span ${rowSpan} / span ${colSpan};\n  }`;
    })
    .join("\n\n");

  const css = `<style>\n${containerCSS}${
    itemsCSS ? "\n\n" + itemsCSS : ""
  }\n</style>`;

  const html = `<div class="grid-container">\n${sortedZones
    .map(
      (zone) =>
        `  <div class="grid-item-${
          props.zones.indexOf(zone) + 1
        }">\n    <!-- Element ${
          props.zones.indexOf(zone) + 1
        } content -->\n  </div>`
    )
    .join("\n")}\n</div>`;

  const jsx = `<div className="grid-container">\n${sortedZones
    .map(
      (zone) =>
        `  <div className="grid-item-${
          props.zones.indexOf(zone) + 1
        }">\n    {/* Element ${
          props.zones.indexOf(zone) + 1
        } content */}\n  </div>`
    )
    .join("\n")}\n</div>`;

  return { css, html, jsx };
};

export const generatePositionCode = (
  props: PositionProps,
  format: OutputFormat
): string | { css: string; html: string } => {
  if (format === "tailwind") {
    return props.elements
      .map(
        (element) =>
          `<div className="absolute ${Object.entries(element.position)
            .map(([key, value]) => `${key}-[${value}px]`)
            .join(" ")}">\n  {/* Element ${element.id} content */}\n</div>`
      )
      .join("\n\n");
  }

  const itemsCSS = props.elements
    .map((element) => {
      const styles: CSSProperties = {
        position: "absolute",
        ...element.position,
      };

      return `  .element-${element.id} {\n${Object.entries(styles)
        .map(([key, value]) => {
          if (key === "position") {
            return `    ${key
              .replace(/([A-Z])/g, "-$1")
              .toLowerCase()}: ${value};`;
          }
          if (
            ["top", "left", "right", "bottom"].includes(key) &&
            typeof value === "number"
          ) {
            return `    ${key
              .replace(/([A-Z])/g, "-$1")
              .toLowerCase()}: ${value}px;`;
          }
          return `    ${key
            .replace(/([A-Z])/g, "-$1")
            .toLowerCase()}: ${value}px;`;
        })
        .join("\n")}\n  }`;
    })
    .join("\n\n");

  const css = `<style>\n${itemsCSS}\n</style>`;
  const html = props.elements
    .map(
      (element) =>
        `<div class="element-${element.id}">\n  <!-- Element ${element.id} content -->\n</div>`
    )
    .join("\n");

  return { css, html };
};
