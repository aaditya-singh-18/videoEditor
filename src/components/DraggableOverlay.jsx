import { useRef, useState, useEffect } from "react";

export default function DraggableOverlay({ overlay, onUpdate }) {
  const overlayRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
    const rect = overlayRef.current.getBoundingClientRect();
    setOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const parentRect = overlayRef.current.parentNode.getBoundingClientRect();
    const newX = e.clientX - parentRect.left - offset.x;
    const newY = e.clientY - parentRect.top - offset.y;
    onUpdate(overlay.id, { x: newX, y: newY });
  };

  const handleMouseUp = () => setIsDragging(false);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  });

  return (
    <div
      ref={overlayRef}
      onMouseDown={handleMouseDown}
      className="absolute cursor-grab select-none z-20"
      style={{
        top: overlay.position.y,
        left: overlay.position.x,
      }}
    >
      {overlay.type === "text" && (
        <div className="bg-black bg-opacity-50 text-white px-2 py-1 rounded">
          {overlay.content}
        </div>
      )}

      {overlay.type === "image" && (
        <img src={overlay.src} alt="overlay" className="w-32 pointer-events-none rounded" />
      )}

      {overlay.type === "video" && (
        <video
          src={overlay.src}
          className="w-36 pointer-events-none rounded"
          muted
          playsInline
        />
      )}
    </div>
  );
}
