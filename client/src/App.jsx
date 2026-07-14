import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Group from "./pages/Group";
// import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";
import socket from "./socket/socket";
import { useEffect } from "react";
import { useAuth } from "./hooks/useAuth";
function App() {
  const { token } = useAuth();
  useEffect(() => {

    console.log("Token:", token);

    if (token && !socket.connected) {

        console.log("Connecting socket...");

        socket.connect();

    }

    socket.on("connect", () => {

        console.log("✅ Socket Connected:", socket.id);

    });

    socket.on("connect_error", (err) => {

        console.log("❌ Socket Error:", err.message);

    });

    return () => {

        socket.off("connect");

        socket.off("connect_error");

    };

  }, [token]);
  
  return (
    <Routes>

      <Route path="/" element={<Login />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Dashboard/>
        </ProtectedRoute>
      } />

      <Route path="/group/:groupId" element={
        <ProtectedRoute>
          <Group />
        </ProtectedRoute>
      } />

      {/* <Route path="*" element={<NotFound />} /> */}

    </Routes>
  );
}

export default App;