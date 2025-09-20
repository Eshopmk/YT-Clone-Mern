import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header.jsx";
import Sidebar from "../components/Sidebar.jsx";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function CreateChannel() {
  const { token } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [form, setForm] = useState({ channelName: "", description: "", channelBanner: "" });
  const navigate = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/channels", form, { headers: { Authorization: `Bearer ${token}` }});
      alert("Channel created!");
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.error || "Failed to create channel");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onToggleSidebar={() => setSidebarOpen(s => !s)} />
      <div className="max-w-6xl mx-auto flex">
        <Sidebar open={sidebarOpen} />
        <main className="flex-1 p-6">
          <h1 className="text-xl font-bold mb-4">Create Channel</h1>
          <form onSubmit={submit} className="space-y-3 bg-white border p-4 rounded">
            <input name="channelName" placeholder="Channel Name" value={form.channelName} onChange={onChange} className="w-full border rounded px-3 py-2" required/>
            <input name="description" placeholder="Description" value={form.description} onChange={onChange} className="w-full border rounded px-3 py-2" />
            <input name="channelBanner" placeholder="Banner URL" value={form.channelBanner} onChange={onChange} className="w-full border rounded px-3 py-2" />
            <button className="px-3 py-2 border rounded w-full">Create</button>
          </form>
        </main>
      </div>
    </div>
  );
}
