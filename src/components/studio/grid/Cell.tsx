import { CellProps } from "@/utils/types";

const Cell: React.FC<CellProps> = ({
  onMouseDown,
  onMouseUp,
  onMouseEnter,
  style,
}) => {
  return (
    <div
      className="cell"
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
      onMouseEnter={onMouseEnter}
      style={style}
    />
  );
};

export default Cell;
