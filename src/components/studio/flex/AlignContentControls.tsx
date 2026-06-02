import { AlignContent, AlignContentControlsProps } from "@/utils/types";

const AlignContentControls: React.FC<AlignContentControlsProps> = ({
  alignContent,
  setAlignContent,
  colors,
  svg,
}) => {
  const options = [
    {
      value: "flex-start",
      title: "Align content at the start",
      rects: [
        { x: 2, y: 2, width: 20, height: 2, fill: colors.normal1 },
        { x: 2, y: 5, width: 20, height: 2, fill: colors.normal2 },
        { x: 2, y: 8, width: 20, height: 2, fill: colors.normal3 },
      ],
    },
    {
      value: "flex-end",
      title: "Align content at the end",
      rects: [
        { x: 2, y: 14, width: 20, height: 2, fill: colors.normal1 },
        { x: 2, y: 17, width: 20, height: 2, fill: colors.normal2 },
        { x: 2, y: 20, width: 20, height: 2, fill: colors.normal3 },
      ],
    },
    {
      value: "center",
      title: "Align content at the center",
      rects: [
        { x: 2, y: 8, width: 20, height: 2, fill: colors.normal1 },
        { x: 2, y: 11, width: 20, height: 2, fill: colors.normal2 },
        { x: 2, y: 14, width: 20, height: 2, fill: colors.normal3 },
      ],
    },
    {
      value: "space-between",
      title: "Space between",
      rects: [
        { x: 2, y: 2, width: 20, height: 2, fill: colors.normal1 },
        { x: 2, y: 11, width: 20, height: 2, fill: colors.normal2 },
        { x: 2, y: 20, width: 20, height: 2, fill: colors.normal3 },
      ],
    },
    {
      value: "space-around",
      title: "Space around",
      rects: [
        { x: 2, y: 4, width: 20, height: 2, fill: colors.normal1 },
        { x: 2, y: 11, width: 20, height: 2, fill: colors.normal2 },
        { x: 2, y: 18, width: 20, height: 2, fill: colors.normal3 },
      ],
    },
    {
      value: "stretch",
      title: "Stretch",
      rects: [
        { x: 2, y: 2, width: 20, height: 4, fill: colors.normal1 },
        { x: 2, y: 10, width: 20, height: 4, fill: colors.normal2 },
        { x: 2, y: 18, width: 20, height: 4, fill: colors.normal3 },
      ],
    },
  ];

  const buttonClass = (isActive: boolean) =>
    `p-2 rounded-lg border-2 ${
      isActive ? "border-indigo-500 bg-indigo-100" : "border-gray-300 bg-white dark:bg-slate-800 dark:border-sky-900/50"
    }`;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span
          className="text-sm font-medium"
          title="align-content property in CSS"
        >
          Align Content (align-content):
        </span>
        <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-mono">
          {alignContent}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => setAlignContent(option.value as AlignContent)}
            className={buttonClass(alignContent === option.value)}
            title={option.title}
          >
            <svg width={svg.width} height={svg.height} viewBox={svg.viewBox}>
              {option.rects.map((rect, index) => (
                <rect
                  key={index}
                  x={rect.x}
                  y={rect.y}
                  width={rect.width}
                  height={rect.height}
                  fill={rect.fill}
                />
              ))}
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
};

export default AlignContentControls;
