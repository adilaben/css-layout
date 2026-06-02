const InstructionsTooltip = () => {
  return (
    <div className="absolute z-50 md:left-1/2 md:transform md:-translate-x-1/2 mt-3 w-80 bg-gradient-to-br from-indigo-50 via-white to-purple-50 text-gray-800 text-sm p-5 rounded-xl shadow-2xl border border-indigo-100 hidden group-hover:flex flex-col gap-3 transition-all duration-300 ease-in-out hover:shadow-[0_10px_20px_rgba(99,102,241,0.2)]">
      <h2 className="text-xl font-bold text-indigo-700 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
        How to Use FlexStudio
      </h2>
      <ul className="space-y-2 pl-0">
        <li className="flex items-start gap-2">
          <span className="flex-shrink-0 w-2 h-2 mt-1.5 rounded-full bg-indigo-500" />
          <span>
            <strong className="font-semibold text-indigo-600">3 Boxes:</strong>{" "}
            Start with 3 boxes to arrange.
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="flex-shrink-0 w-2 h-2 mt-1.5 rounded-full bg-indigo-500" />
          <span>
            <strong className="font-semibold text-indigo-600">Drag:</strong>{" "}
            Move boxes by dragging them.
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="flex-shrink-0 w-2 h-2 mt-1.5 rounded-full bg-indigo-500" />
          <span>
            <strong className="font-semibold text-indigo-600">
              Direction:
            </strong>{" "}
            Pick horizontal or vertical layout (colored boxes show order;
            reversed if flipped).
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="flex-shrink-0 w-2 h-2 mt-1.5 rounded-full bg-indigo-500" />
          <span>
            <strong className="font-semibold text-indigo-600">Spread:</strong>{" "}
            Choose how boxes spread out across the line.
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="flex-shrink-0 w-2 h-2 mt-1.5 rounded-full bg-indigo-500" />
          <span>
            <strong className="font-semibold text-indigo-600">Align:</strong>{" "}
            Set how boxes line up vertically or horizontally.
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="flex-shrink-0 w-2 h-2 mt-1.5 rounded-full bg-indigo-500" />
          <span>
            <strong className="font-semibold text-indigo-600">Wrap:</strong>{" "}
            Decide if boxes stay in one line or wrap to new lines.
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="flex-shrink-0 w-2 h-2 mt-1.5 rounded-full bg-indigo-500" />
          <span>
            <strong className="font-semibold text-indigo-600">Gap:</strong>{" "}
            Space between boxes (in pixels).
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="flex-shrink-0 w-2 h-2 mt-1.5 rounded-full bg-indigo-500" />
          <span>
            <strong className="font-semibold text-indigo-600">Groups:</strong>{" "}
            &ldquo;Make Group&rdquo; turns a box into a mini-layout with 3 sub-boxes.
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="flex-shrink-0 w-2 h-2 mt-1.5 rounded-full bg-indigo-500" />
          <span>
            <strong className="font-semibold text-indigo-600">
              Add/Reset:
            </strong>{" "}
            &ldquo;Add Item&rdquo; for more boxes, &ldquo;Reset&rdquo; to 3.
          </span>
        </li>
      </ul>
    </div>
  );
};

export default InstructionsTooltip;
