import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import { HomePage } from "./pages/HomePage";
import { StoryPage } from "./pages/StoryPage";
import { Layout } from "./components/Layout";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/sogur/:slug" element={<StoryPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
