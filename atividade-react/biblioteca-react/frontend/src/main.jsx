import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/index.css"; // ajuste o caminho para onde está seu index.css
import "./App.css"
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);