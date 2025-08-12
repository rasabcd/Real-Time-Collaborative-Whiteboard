import Homepage from "./Components/Homepage";
import Room from "./Components/Room";
import io from "socket.io-client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useEffect } from "react";
const server = "http://localhost:1000";
const connectionOptions = {
  "force new connection": true,
  reconnectionAttempts: "Infinity",
  timeout: 10000,
  transports: ["websocket"],
};
const socket = io(server, connectionOptions);
const router = createBrowserRouter([
  {
    path: "/",
    element: <Homepage socket={socket} />,
  },
  {
    path: "/:roomCode",
    element: <Room />,
  },
]);

function App() {
  useEffect(() => {
    socket.on("userIsJoined", (data) => {
      if (data.success) {
        console.log("userJoined");
      } else {
        console.log("Something went wrong");
      }
    });
  }, []);
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
