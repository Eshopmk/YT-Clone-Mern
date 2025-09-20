// client/src/components/VideoCard.jsx
import { Link } from "react-router-dom";

export default function VideoCard({ video, small }) {
  if (!video) return null;

  return (
    <div
      className={`flex ${
        small ? "gap-2" : "flex-col"
      } bg-white rounded-lg shadow-sm`}
    >
      {/* Thumbnail */}
      <Link to={`/watch/${video._id}`} className="flex-shrink-0">
        <img
          src={video.thumbnailUrl || "/youtube.webp"}
          alt={video.title || "Untitled"}
          className={`rounded-lg ${
            small ? "w-40 h-24" : "w-full h-48"
          } object-cover`}
        />
      </Link>

      {/* Video Info */}
      <div className="p-2">
        <h3 className="font-semibold text-sm line-clamp-2">
          <Link to={`/watch/${video._id}`} className="hover:underline">
            {video.title || "Untitled"}
          </Link>
        </h3>
        <p className="text-xs text-gray-500">
          {video.channelId?.channelName || "Unknown Channel"}
        </p>
        <p className="text-xs text-gray-400">
          {video.views} views · {video.category}
        </p>
      </div>
    </div>
  );
}



