import { Link } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

export default function Header({ onToggleSidebar, onSearch }) {
  const { user, setUser, setToken } = useAuth();
  const [q, setQ] = useState("");

  const handleSearch = (e) => {
    e?.preventDefault();
    if (!q.trim()) return;
    onSearch?.(q.trim());
  };

  const signOut = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("yt_user");
    localStorage.removeItem("yt_token");
  };

  return (
    <header className="sticky top-0 z-20 bg-white border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
        <button onClick={onToggleSidebar} className="p-2 border rounded hover:bg-gray-100 md:hidden">☰</button>
        <Link to="/" className="flex items-center gap-2">
          <img src="/youtube.webp" alt="logo" className="h-8" />
          <span className="font-bold text-xl">YouTube Clone</span>
        </Link>
        <form onSubmit={handleSearch} className="flex-1 flex items-center gap-2 ml-4">
          <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search" className="w-full border rounded px-3 py-2" />
          <button type="submit" className="px-3 py-2 border rounded">Search</button>
        </form>
        {user ? (
          <div className="ml-4 flex items-center gap-2">
            <div>Hi, <strong>{user.username}</strong></div>
            <button onClick={signOut} className="px-2 py-1 border rounded">Sign out</button>
          </div>
        ) : (
          <Link to="/auth" className="ml-4 px-3 py-2 border rounded">Sign in</Link>
        )}
      </div>
    </header>
  );
}
