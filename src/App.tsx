import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "@/layouts/AppLayout";
import Home from "@/pages/Home";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route
            path="/search"
            element={<h1 className="text-2xl font-bold">Search</h1>}
          />
          <Route
            path="/explore"
            element={<h1 className="text-2xl font-bold">Explore</h1>}
          />
          <Route
            path="/library"
            element={<h1 className="text-2xl font-bold">Your Library</h1>}
          />
          <Route
            path="/rooms"
            element={<h1 className="text-2xl font-bold">Listening Rooms</h1>}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
