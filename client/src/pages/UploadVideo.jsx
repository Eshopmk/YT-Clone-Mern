import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Header from "../components/Header.jsx";
import Sidebar from "../components/Sidebar.jsx";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function UploadVideo() {
  const { token } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [form, setForm] = useState({ title: "", description: "", thumbnailUrl: "", videoUrl: "", channelId: "", category: "Education" });
  const [searchParams] = useSearchParams();
  const editId = searchParams.get("edit");
  const navigate = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const loadVideo = async () => {
    if (!editId) return;
    const { data } = await api.get(`/videos/${editId}`);
    setForm({
      title: data.video.title,
      description: data.video.description,
      thumbnailUrl: data.video.thumbnailUrl,
      videoUrl: data.video.videoUrl,
      channelId: data.video.channelId?._id || "",
      category: data.video.category
    });
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.put(`/videos/${editId}`, form, { headers: { Authorization: `Bearer ${token}` }});
        alert("Video updated!");
      } else {
        await api.post("/videos", form, { headers: { Authorization: `Bearer ${token}` }});
        alert("Video uploaded!");
      }
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.error || "Operation failed");
    }
  };

  useEffect(() => { loadVideo(); }, [editId]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onToggleSidebar={() => setSidebarOpen(s => !s)} />
      <div className="max-w-6xl mx-auto flex">
        <Sidebar open={sidebarOpen} />
        <main className="flex-1 p-6">
          <h1 className="text-xl font-bold mb-4">{editId ? "Edit Video" : "Upload Video"}</h1>
          <form onSubmit={submit} className="space-y-3 bg-white border p-4 rounded">
            <input name="title" placeholder="Title" value={form.title} onChange={onChange} className="w-full border rounded px-3 py-2" required/>
            <input name="thumbnailUrl" placeholder="Thumbnail URL" value={form.thumbnailUrl} onChange={onChange} className="w-full border rounded px-3 py-2" required/>
            <input name="videoUrl" placeholder="Video URL (mp4)" value={form.videoUrl} onChange={onChange} className="w-full border rounded px-3 py-2" required/>
            <textarea name="description" placeholder="Description" value={form.description} onChange={onChange} className="w-full border rounded px-3 py-2" />
            <input name="channelId" placeholder="Channel ID" value={form.channelId} onChange={onChange} className="w-full border rounded px-3 py-2" required/>
            <select name="category" value={form.category} onChange={onChange} className="w-full border rounded px-3 py-2">
              {["Education","Gaming","Music","Sports","News","Comedy"].map(c => <option key={c}>{c}</option>)}
            </select>
            <button className="px-3 py-2 border rounded w-full">{editId ? "Update" : "Upload"}</button>
          </form>
        </main>
      </div>
    </div>
  );
}
