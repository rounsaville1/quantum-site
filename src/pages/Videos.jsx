import { useState } from "react";
import VideoUploader from "../components/VideoUploader";
const presetVideos = ["video1.mp4", "video2.mp4", "output.mp4"];
export default function Videos() {
  const [customVideos, setCustomVideos] = useState([]);
  const [volume, setVolume] = useState(1);
  function handleUpload(urls) {
    setCustomVideos(prev => [...prev, ...urls]);
  }
  return (
    <section className="py-10 px-6">
      <h2 className="text-3xl font-bold mb-6">🎬 Innovation Loops</h2>
      <VideoUploader onUpload={handleUpload} />
      <label className="block text-white mb-2">Global Volume</label>
      <input type="range" min="0" max="1" step="0.01" value={volume} onChange={e => setVolume(parseFloat(e.target.value))} className="w-full mb-8" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {presetVideos.map((file, i) => (
          <video key={"preset-" + i} controls volume={volume} className="rounded shadow">
            <source src={`/videos/${file}`} type="video/mp4" />
          </video>
        ))}
        {customVideos.map((url, i) => (
          <video key={"custom-" + i} controls volume={volume} className="rounded shadow">
            <source src={url} type="video/mp4" />
          </video>
        ))}
      </div>
    </section>
  );
}
