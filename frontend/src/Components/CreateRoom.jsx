import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
const CreateRoom = ({ socket }) => {
  const [name, setName] = useState("");
  const [roomCode, setRoomCode] = useState("");
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();
  const generateRoomCode = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    setRoomCode(code);
    setCopied(false);
  };

  const copyToClipboard = () => {
    if (!roomCode) return;
    navigator.clipboard.writeText(roomCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleCreateRoom = () => {
    if (!name || !roomCode) {
      alert("Please enter your name and generate a room code.");
      return;
    }
    const roomData = {
      name,
      roomCode,
      host: true,
      presenter: true,
    };
    navigate(`/${roomCode}`);
    socket.emit("userJoined", roomData);
  };

  return (
    <div className="card w-full max-w-sm bg-white border border-gray-300 shadow-md p-6 space-y-6 text-black">
      <h2 className="text-2xl font-semibold text-center">Create a Room</h2>

      {/* Name Input */}
      <label className="form-control">
        <input
          type="text"
          placeholder="Enter your name"
          className="input input-bordered border-gray-300 bg-white text-black"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      {/* Room Code Row */}
      <div className="flex gap-2">
        <input
          type="text"
          className="input input-bordered border-gray-300 bg-white text-black flex-1"
          placeholder="Room code"
          value={roomCode}
          readOnly
        />
        <button
          className="btn btn-sm border border-gray-300 bg-white text-black"
          onClick={generateRoomCode}
        >
          Generate
        </button>
        <button
          className="btn btn-sm border border-gray-300 bg-white text-black"
          onClick={copyToClipboard}
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      {/* Create Room Button */}
      <button
        className="btn w-full bg-blue-500 text-white hover:bg-blue-600"
        onClick={handleCreateRoom}
      >
        Create Room
      </button>
    </div>
  );
};

export default CreateRoom;
