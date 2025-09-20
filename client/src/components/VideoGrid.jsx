// client/src/components/VideoGrid.jsx
import VideoCard from "./VideoCard.jsx";

export default function VideoGrid({ videos }) {
  if (!videos || videos.length === 0) {
    return <p className="p-4 text-gray-500">No videos found.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      {videos.map((video) => (
        <VideoCard key={video._id} video={video} />
      ))}
    </div>
  );
}
