import { PreviewProps, Zone } from "@/utils/types";
import { Trash2 } from "lucide-react";

const Preview: React.FC<PreviewProps> = ({
  zones,
  current,
  removeZone,
  cols,
  rows,
  colGap,
  rowGap,
  padding,
}) => {
  const cells = [...zones, current]
    .filter((zone): zone is Zone => !!zone)
    .map((zone, index) => {
      const style: React.CSSProperties = {
        gridArea: `${zone.start.y + 1} / ${zone.start.x + 1} / span ${
          zone.end.y - zone.start.y + 1
        } / span ${zone.end.x - zone.start.x + 1}`,
      };


      const classNames = [
        "cell",
        zone.current
          ? "current"
          : "selected h-full w-full flex items-center justify-center group",
      ].join(" ");

      return (
        <div
          className={classNames}
          style={style}
          key={`preview-${index}`}
      
        >
          {!zone.current && (
            <div className="absolute md:top-2 md:right-2 right-0 top-1">
              <button
                onClick={() => removeZone(index)}
                className={`bg-red-100 p-1 rounded hover:bg-red-200 opacity-0 group-hover:opacity-100`}
                title="Remove Item"
              >
                <Trash2 size={14} />
              </button>
            </div>
          )}
          {!zone.current && (
            <span className="font-medium text-sm">
              <span className="hidden md:inline">Element </span> {index + 1}
            </span>
          )}
        </div>
      );
    });

  return (
    <div
      className="absolute grid grid-flow-dense pointer-events-none w-full md:h-[25vw] h-[50vh]"
      style={{
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
        columnGap: `${colGap}px`,
        rowGap: `${rowGap}px`,
        padding: `${padding}px`,
      }}
    >
      {cells}
    </div>
  );
};

export default Preview;
