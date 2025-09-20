import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header.jsx";
import Sidebar from "../components/Sidebar.jsx";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Channel() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [info, setInfo] = useState(null);
  const { user, token } = useAuth();

  const load = async () => {
    const { data } = await api.get(`/channels/${id}`);
    setInfo(data);
  };

  useEffect(() => { load(); }, [id]);

  if (!info) return <div className="p-6">Loading...</div>;

  const { channel, videos } = info;
  const isOwner = user && channel.owner === user.id;

  const deleteVideo = async (vid) => {
    if (!confirm("Delete this video?")) return;
    await api.delete(`/videos/${vid}`, { headers: { Authorization: `Bearer ${token}` } });
    load();
  };

  const deleteChannel = async () => {
    if (!confirm("Delete this channel?")) return;
    await api.delete(`/channels/${id}`, { headers: { Authorization: `Bearer ${token}` } });
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onToggleSidebar={() => setSidebarOpen(s => !s)} />
      <div className="max-w-7xl mx-auto flex pt-4 gap-4">
        <Sidebar open={sidebarOpen} />
        <main className="flex-1">
          {channel.channelBanner && <img src={channel.channelBanner} alt="banner" className="w-full h-48 object-cover rounded-lg" />}
          <div className="flex items-center mt-4 px-4 gap-4">
            <img src={channel.avatar || "/logo.png"} alt="avatar" className="w-16 h-16 rounded-full" />
            <div>
              <h1 className="text-2xl font-bold">{channel.channelName}</h1>
              <div className="text-sm text-gray-600">{channel.subscribers} subscribers</div>
            </div>
          </div>
          {channel.description && <p className="px-4 mt-2 text-gray-700">{channel.description}</p>}
          {isOwner && (
            <div className="px-4 mt-4 flex gap-2">
              <button onClick={deleteChannel} className="px-3 py-1 border rounded bg-red-500 text-white">Delete Channel</button>
              <button onClick={() => navigate("/upload-video")} className="px-3 py-1 border rounded bg-green-500 text-white">Upload Video</button>
            </div>
          )}
          <div className="mt-6 px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {videos.map(v => (
              <div key={v._id} className="bg-white border rounded p-2">
                <img src={v.thumbnailUrl} alt={v.title} className="w-full h-40 object-cover rounded" />
                <div className="mt-2 font-semibold">{v.title}</div>
                <div className="text-sm text-gray-500">{v.views} views</div>
                {isOwner && <div className="mt-2 flex gap-2">
                  <button onClick={() => navigate(`/upload-video?edit=${v._id}`)} className="px-2 py-1 border rounded bg-blue-500 text-white">Edit</button>
                  <button onClick={() => deleteVideo(v._id)} className="px-2 py-1 border rounded bg-red-500 text-white">Delete</button>
                </div>}
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
