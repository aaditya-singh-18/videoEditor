import { useState, useRef } from "react";
import txtIcon from "../assets/textIcon.jpg";
import imgIcon from "../assets/imgIcon.jpg";
import videoIcon from "../assets/videoIcon.jpg";
import { imageOverlays, videoOverlays } from "../assets/drive";
import DraggableOverlay from "./DraggableOverlay";

export default function VideoEditor() {
  const [videoSrc, setVideoSrc] = useState(null);
  const [overlays, setOverlays] = useState([]);
  const [overlayPicker, setOverlayPicker] = useState(null);
  const videoRef = useRef(null);

  const addTextOverlay = () => {
    setOverlays((prev) => [
      ...prev,
      {
        id: Date.now(),
        type: "text",
        content: "New Text",
        position: { x: 50, y: 50 },
        start_time: 0,
        end_time: 3,
      },
    ]);
  };

  const addOverlay = (item, type) => {
    setOverlays((prev) => [
      ...prev,
      {
        id: Date.now(),
        type: type,
        src: item.url,
        position: { x: 50, y: 50 },
        start_time: 0,
        end_time: 5,
      },
    ]);
    setOverlayPicker(null);
  };

  const updateOverlayPosition = (id, newPos) => {
    setOverlays((prev) =>
      prev.map((o) => (o.id === id ? { ...o, position: newPos } : o))
    );
  };

  const updateTime = (id, field, value) => {
    setOverlays((prev) =>
      prev.map((o) => (o.id === id ? { ...o, [field]: Number(value) } : o))
    );
  };

  const uploadVideo = (e) => {
    const file = e.target.files[0];
    if (file) setVideoSrc(URL.createObjectURL(file));
  };

  return (
    <div className="p-6 flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setOverlayPicker("mainVideo")}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Choose Video
        </button>

        <input
          type="file"
          accept="video/*"
          onChange={uploadVideo}
          className="text-sm"
        />
      </div>

      <h3 className="text-xl font-semibold">Add Overlay</h3>

      <div className="flex gap-6">
        <button onClick={addTextOverlay} className="w-12 cursor-pointer">
          <img src={txtIcon} alt="Text" />
        </button>
        <button
          onClick={() => setOverlayPicker("image")}
          className="w-12 cursor-pointer"
        >
          <img src={imgIcon} alt="Image" />
        </button>
        <button
          onClick={() => setOverlayPicker("video")}
          className="w-12 cursor-pointer"
        >
          <img src={videoIcon} alt="Video" />
        </button>
      </div>

      <div className="flex justify-center mt-4">
        {!videoSrc && <p className="text-lg text-gray-600">Upload a video to begin</p>}

        {videoSrc && (
          <div className="relative border rounded-lg shadow-md overflow-hidden w-[640px] h-auto">
            <video ref={videoRef} src={videoSrc} controls className="w-full" />
            {overlays.map((o) => (
              <DraggableOverlay key={o.id} overlay={o} onUpdate={updateOverlayPosition} />
            ))}
          </div>
        )}
      </div>

      <div className="p-4 bg-gray-100 rounded-lg shadow-inner">
        <h3 className="text-lg font-semibold mb-2">Overlay Settings</h3>
        {overlays.map((o) => (
          <div key={o.id} className="p-3 bg-white shadow rounded-lg mb-3">
            <h4 className="font-medium mb-1">{o.type.toUpperCase()}</h4>

            {o.type === "text" && (
              <input
                type="text"
                value={o.content}
                onChange={(e) =>
                  setOverlays((prev) =>
                    prev.map((p) =>
                      p.id === o.id ? { ...p, content: e.target.value } : p
                    )
                  )
                }
                className="border px-2 py-1 rounded w-full mb-2"
              />
            )}

            <div className="flex items-center gap-4">
              <div>
                <label className="text-sm">Start Time</label>
                <input
                  type="number"
                  min="0"
                  value={o.start_time}
                  onChange={(e) => updateTime(o.id, "start_time", e.target.value)}
                  className="border px-2 py-1 rounded ml-2 w-20"
                />
              </div>
              <div>
                <label className="text-sm">End Time</label>
                <input
                  type="number"
                  min="0"
                  value={o.end_time}
                  onChange={(e) => updateTime(o.id, "end_time", e.target.value)}
                  className="border px-2 py-1 rounded ml-2 w-20"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {overlayPicker && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg max-h-[80vh] overflow-y-auto w-[80vw] md:w-[60vw]">
            <h4 className="text-lg font-semibold mb-4">
              {overlayPicker === "mainVideo"
                ? "Select Main Video"
                : overlayPicker === "image"
                ? "Select Image Overlay"
                : "Select Video Overlay"}
            </h4>

            <div className="grid grid-cols-3 gap-4">
              {(overlayPicker === "image" ? imageOverlays : videoOverlays).map((item) =>
                overlayPicker === "image" ? (
                  <img
                    key={item.id}
                    src={item.url}
                    className="w-24 rounded cursor-pointer shadow"
                    onClick={() => addOverlay(item, "image")}
                  />
                ) : (
                  <video
                    key={item.id}
                    src={item.url}
                    className="w-24 rounded cursor-pointer shadow"
                    muted
                    controls
                    onClick={() => addOverlay(item, overlayPicker === "mainVideo" ? "mainVideo" : "video")}
                  />
                )
              )}
            </div>

            <button
              onClick={() => setOverlayPicker(null)}
              className="mt-4 px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
