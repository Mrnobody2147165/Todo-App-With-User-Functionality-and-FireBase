import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Login from "./Login.jsx";
import { ThemeProvider } from "./ThemeContext.jsx";
import { BrowserRouter , Routes , Route } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <Routes>
          <Route path="/App.jsx" element={<App/>}></Route>
          <Route path="/" element={<Login/>}></Route>
        </Routes>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);
