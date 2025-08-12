import React, { useState, useRef } from "react";
import WhiteBoardHeader from "./WhiteBoardHeader";
import ToolBar from "./ToolBar";
import WhiteBoard from "./WhiteBoard";

const Room = () => {
  const [usersOnline, setUsersOnline] = useState(0);
  const [tool, setTool] = useState("pencil");
  const [color, setColor] = useState("#000000");
  const [elements, setElements] = useState([]);
  const [history, setHistory] = useState([]);
  const canvasRef = useRef(null); //canvasref
  const ctxRef = useRef(null); //contextref

  const handleUndo = () => {
    setHistory((prevHistory) => [
      ...prevHistory,
      elements[elements.length - 1],
    ]);
    setElements((prevElement) => prevElement.slice(0, prevElement.length - 1));
  };

  const handleRedo = () => {
    setElements((prevElement) => [...prevElement, history[history.length - 1]]);
    setHistory((prevHistory) => prevHistory.slice(0, prevHistory.length - 1));
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctxRef.current.clearRect(
      0,
      0,
      canvasRef.current.width,
      canvasRef.current.height
    );
    setElements([]);
    ctx.fillRect = "white";
  };

  return (
    <div className="flex flex-col h-screen">
      <WhiteBoardHeader usersOnline={usersOnline} />
      <ToolBar
        onToolChange={setTool}
        onColorChange={setColor}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onClear={handleClear}
        elements={elements}
        history={history}
      />
      <div className="flex-1">
        <WhiteBoard
          tool={tool}
          color={color}
          canvasRef={canvasRef}
          ctxRef={ctxRef}
          elements={elements}
          setElements={setElements}
        />
      </div>
    </div>
  );
};

export default Room;
