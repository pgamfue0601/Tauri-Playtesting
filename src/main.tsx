import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter, Route, Routes } from "react-router";
import Details from "./components/Details";
import CardSearch from "./components/CardSearch";
import CardDetails from "./components/CardDetails";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" index element={<App />} />
        <Route path="/details" element={<Details />} />
        <Route path="/card-search" element={<CardSearch />} />
        <Route path="/card-details/:id" element={<CardDetails />}/>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
