import React from "react";

const WhiteBoardHeader = ({ usersOnline }) => {
  return (
    <div className="w-full bg-white border-b px-4 py-6 flex justify-between items-center shadow h-24">
      <h1 className="text-3xl font-bold text-blue-600 text-center w-full">
        White Board (Users Online: {usersOnline})
      </h1>
    </div>
  );
};

export default WhiteBoardHeader;
