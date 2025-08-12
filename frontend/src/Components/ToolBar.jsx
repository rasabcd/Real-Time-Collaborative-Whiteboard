import React from "react";

const ToolBar = ({
  onToolChange,
  onColorChange,
  onUndo,
  onRedo,
  onClear,
  elements,
  history
}) => {
  return (
    <div className="w-full bg-white text-black px-4 py-3 flex flex-wrap justify-center items-center border-b shadow-sm gap-x-15 gap-y-2">
      
      {/* Tool Buttons */}
      <div className="flex gap-2">
        <button onClick={() => onToolChange("pencil")} className="border px-3 py-1 rounded hover:bg-gray-100">
          Pencil
        </button>
        <button onClick={() => onToolChange("line")} className="border px-3 py-1 rounded hover:bg-gray-100">
          Line
        </button>
        <button onClick={() => onToolChange("rectangle")} className="border px-3 py-1 rounded hover:bg-gray-100">
          Rectangle
        </button>
        <button onClick={() => onToolChange("eraser")} className="border px-3 py-1 rounded hover:bg-gray-100">
          Eraser
        </button>
      </div>

      {/* Color Picker */}
      <div className="ml-6">
        <input
          type="color"
          onChange={(e) => onColorChange(e.target.value)}
          className="w-10 h-10 border rounded"
        />
      </div>

      {/* Undo / Redo Buttons */}
      <div className="flex gap-2 ml-6">
        <button onClick={onUndo}  disabled={elements.length===0} className="bg-blue-500 text-white px-3 py-1 rounded  hover:bg-blue-600">
          Undo
        </button>
        <button onClick={onRedo} disabled={history.length===0} className="bg-blue-500 text-white px-3 py-1 rounded  hover:bg-blue-600">
          Redo
        </button>
      </div>

      {/* Clear Board */}
      <div className="ml-6">
        <button onClick={onClear} className="bg-red-500 text-white px-3 py-1 rounded  hover:bg-red-600">
          Clear Board
        </button>
      </div>
    </div>
  );
};

export default ToolBar;
