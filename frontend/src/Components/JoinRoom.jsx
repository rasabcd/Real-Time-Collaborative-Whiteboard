import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
const JoinRoom = ({ socket }) => {
  const [name, setName] = useState("");
  const [roomCode, setRoomCode] = useState("");
  const navigate = useNavigate();
  const handleJoinRoom = () => {
    if (!name || !roomCode) {
      alert("Please enter your name and room code.");
      return;
    }
    navigate(`/${roomCode}`);
  };
  
  return (
    <div className="card w-full md:w-96   bg-white border border-gray-300  shadow-md p-6 space-y-6  text-black">
      <h2 className="text-2xl font-semibold text-center">Join a Room</h2>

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

      {/* Room Code Input */}
      <label className="form-control">
        <input
          type="text"
          className="input input-bordered border-gray-300 bg-white text-black"
          placeholder="Enter room code"
          value={roomCode}
          onChange={(e) => setRoomCode(e.target.value)}
        />
      </label>

      {/* Join Room Button */}
      <button className="btn btn-primary w-full" onClick={handleJoinRoom}>
        Join Room
      </button>
    </div>
  );
};

export default JoinRoom;
