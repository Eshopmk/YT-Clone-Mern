import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import VideoPlayer from "./pages/VideoPlayer.jsx";
import Channel from "./pages/Channel.jsx";
import Auth from "./pages/Auth.jsx";
import CreateChannel from "./pages/CreateChannel.jsx";
import UploadVideo from "./pages/UploadVideo.jsx";
import NotFound from "./pages/NotFound.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/watch/:id" element={<VideoPlayer />} />
        <Route path="/channel/:id" element={<Channel />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/create-channel" element={<CreateChannel />} />
        <Route path="/upload-video" element={<UploadVideo />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AuthProvider>
  );
}
