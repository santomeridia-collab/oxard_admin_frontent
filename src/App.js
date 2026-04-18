import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import HomeSettings from "./pages/HomeSettings";
import Courses from "./pages/Courses";
import AboutManager from "./pages/AboutManager";
import GalleryEventsManager from "./pages/GalleryEventsManager";
import NewsBlogManager from "./pages/NewsBlogManager";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/home-settings" element={<HomeSettings />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/about-manager" element={<AboutManager />} />
        <Route path="/gallery-events" element={<GalleryEventsManager />} />
        <Route path="/news-blog" element={<NewsBlogManager />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;