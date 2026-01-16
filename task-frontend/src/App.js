import React, { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Tasks from "./pages/Tasks";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [showRegister, setShowRegister] = useState(false);

  if (!token) {
    return showRegister ? (
      <>
        <Register setShowRegister={setShowRegister} />
        <ToastContainer />
      </>
    ) : (
      <>
        <Login setToken={setToken} setShowRegister={setShowRegister} />
        <ToastContainer />
      </>
    );
  }

  return (
    <>
      <Tasks setToken={setToken} />
      <ToastContainer />
    </>
  );
}

export default App;
