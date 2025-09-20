// client/src/pages/VideoPlayer.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/axios.js";
import Header from "../components/Header.jsx";
import Sidebar from "../components/Sidebar.jsx";
import VideoCard from "../components/VideoCard.jsx";

export default function VideoPlayer() {
  const { id } = useParams();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [videoData, setVideoData] = useState(null);
  const [comments, setComments] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [newComment, setNewComment] = useState("");

  // Load video + comments
  const loadVideo = async () => {
    try {
      const { data } = await api.get(`/videos/${id}`);
      setVideoData(data.video);
      setComments(data.comments || []);
    } catch (err) {
      console.error("Error loading video:", err);
    }
  };

  // Load recommendations
  const loadRecommendations = async () => {
    try {
      const { data } = await api.get("/videos");
      setRecommendations(data.filter((v) => v._id !== id));
    } catch (err) {
      console.error("Error loading recommendations:", err);
    }
  };

  // Like
  const handleLike = async () => {
    try {
      await api.post(`/videos/${id}/like`);
      loadVideo();
    } catch (err) {
      console.error("Error liking video:", err);
    }
  };

  // Dislike
  const handleDislike = async () => {
    try {
      await api.post(`/videos/${id}/dislike`);
      loadVideo();
    } catch (err) {
      console.error("Error disliking video:", err);
    }
  };

  // Subscribe
  const handleSubscribe = async () => {
    try {
      await api.post(`/channels/${videoData.channelId._id}/subscribe`);
      loadVideo();
    } catch (err) {
      console.error("Error subscribing:", err);
    }
  };

  // Unsubscribe
  const handleUnsubscribe = async () => {
    try {
      await api.post(`/channels/${videoData.channelId._id}/unsubscribe`);
      loadVideo();
    } catch (err) {
      console.error("Error unsubscribing:", err);
    }
  };

  // Add comment
  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    try {
      await api.post(`/comments/${id}`, { text: newComment });
      setNewComment("");
      loadVideo();
    } catch (err) {
      console.error("Error adding comment:", err);
    }
  };

  useEffect(() => {
    loadVideo();
    loadRecommendations();
  }, [id]);

  if (!videoData) return <div className="p-6">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onToggleSidebar={() => setSidebarOpen((s) => !s)} />
      <div className="max-w-7xl mx-auto flex pt-4 gap-4">
        <Sidebar open={sidebarOpen} />

        <main className="flex-1 flex gap-6">
          {/* Video Section */}
          <div className="flex-1">
            <video src={videoData.videoUrl} controls className="w-full rounded-lg" />
            <h1 className="text-xl font-bold mt-4">{videoData.title}</h1>

            {/* Channel Info */}
            <div className="flex items-center gap-3 mt-4">
              <img
                src={videoData.channelId?.avatar || "/logo.png"}
                alt="Channel Avatar"
                className="w-10 h-10 rounded-full"
              />
              <div>
                <Link
                  to={`/channel/${videoData.channelId?._id}`}
                  className="font-semibold hover:underline"
                >
                  {videoData.channelId?.channelName}
                </Link>
                <p className="text-sm text-gray-500">
                  {videoData.channelId?.subscribers || 0} subscribers
                </p>
              </div>
              <button
                onClick={handleSubscribe}
                className="ml-4 px-3 py-1 bg-red-500 text-white rounded-lg"
              >
                Subscribe
              </button>
              <button
                onClick={handleUnsubscribe}
                className="ml-2 px-3 py-1 bg-gray-400 text-white rounded-lg"
              >
                Unsubscribe
              </button>
            </div>

            {/* Like/Dislike */}
            <div className="flex gap-4 mt-4">
              <button
                onClick={handleLike}
                className="px-3 py-1 bg-blue-500 text-white rounded-lg"
              >
                👍 {videoData.likes}
              </button>
              <button
                onClick={handleDislike}
                className="px-3 py-1 bg-red-500 text-white rounded-lg"
              >
                👎 {videoData.dislikes}
              </button>
            </div>

            {/* Description */}
            <p className="text-gray-600 mt-2">{videoData.description}</p>

            {/* Comments */}
            <div className="mt-6">
              <h2 className="font-semibold mb-2">Comments</h2>

              {/* New Comment */}
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add a comment..."
                  className="flex-1 border p-2 rounded-lg"
                />
                <button
                  onClick={handleAddComment}
                  className="px-3 py-1 bg-green-500 text-white rounded-lg"
                >
                  Post
                </button>
              </div>

              {comments.length === 0 ? (
                <p className="text-sm text-gray-500">No comments yet.</p>
              ) : (
                <ul className="space-y-2">
                  {comments.map((c) => (
                    <li key={c._id} className="border-b pb-1">
                      <strong>{c.user?.username}:</strong> {c.text}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Recommendations */}
          <div className="w-80">
            <h2 className="font-semibold mb-2">Recommended</h2>
            <div className="flex flex-col gap-3">
              {recommendations.map((vid) => (
                <VideoCard key={vid._id} video={vid} small />
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
