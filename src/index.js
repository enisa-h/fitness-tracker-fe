import React from "react";
import ReactDOM from "react-dom/client";
import AppMK from "./AppMK.jsx";
import './style.css'; // Changed from index.css to style.css

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <AppMK />
  </React.StrictMode>
);