import React from 'react';
import CreateRoom from './CreateRoom';
import JoinRoom from './JoinRoom';

const Homepage = ({socket}) => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 py-10">
      {/* Heading at the top */}
      <h1 className="text-2xl font-bold text-blue-600 mb-8">
        Welcome to Real-time Whiteboard
      </h1>

      {/* Buttons section */}
      <div className="flex flex-col md:flex-row gap-8 w-full max-w-5xl justify-center">
        <CreateRoom socket={socket}/>
        <JoinRoom socket={socket}/>
      </div>
    </div>
  );
};

export default Homepage;
