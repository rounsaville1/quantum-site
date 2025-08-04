import { useState } from "react";
export default function VideoUploader({ onUpload }) {
  const [previews, setPreviews] = useState([]);
  function handleDrop(e) {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files).filter(f => f.type.includes("video"));
    const urls = files.map(file => URL.createObjectURL(file));
    setPreviews(urls);
    onUpload && onUpload(urls);
  }
  return (
    <div onDrop={handleDrop} onDragOver={e => e.preventDefault()} className="border-2 border-dashed border-gray-400 p-6 rounded text-center mb-6">
      <p className="text-gray-300">Drag & drop videos here</p>
      <div className="grid grid-cols-2 gap-4 mt-4">
        {previews.map((url, i) => (
          <video key={i} controls className="rounded w-full">
            <source src={url} type="video/mp4" />
          </video>
        ))}
      </div>
    </div>
  );
}
