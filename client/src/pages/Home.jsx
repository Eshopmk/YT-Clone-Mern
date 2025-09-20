// client/src/pages/Home.jsx
import { useEffect, useState } from "react";
import Header from "../components/Header.jsx";
import Sidebar from "../components/Sidebar.jsx";
import Filters from "../components/Filters.jsx";
import VideoGrid from "../components/VideoGrid.jsx";
import api from "../api/axios.js";

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [category, setCategory] = useState("All");
  const [videos, setVideos] = useState([]);

  const loadVideos = async (cat = category) => {
    try {
      const { data } = await api.get("/videos", { params: { category: cat } });
      setVideos(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadVideos("All");
  }, []);

  useEffect(() => {
    loadVideos(category);
  }, [category]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onToggleSidebar={() => setSidebarOpen((s) => !s)} />
      <div className="max-w-7xl mx-auto flex pt-4 gap-4">
        <Sidebar open={sidebarOpen} />
        <main className="flex-1">
          <Filters active={category} onChange={setCategory} />
          <VideoGrid videos={videos} />
        </main>
      </div>
    </div>
  );
}
