import React, { useRef, useState, useEffect } from "react";
import "./CircularCarousel.css";

const items = Array.from({ length: 8 }).map((_, i) => ({
  id: i,
  title: `Card ${i + 1}`,
  color: ["#FF6B00", "#4DB6AC", "#9575CD", "#F06292"][i % 4],
}));

export default function CircularCarousel() {
  const ringRef = useRef(null);
  const [angle, setAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [startAngle, setStartAngle] = useState(0);

  const radius = 200;
  const cardCount = items.length;
  const anglePerItem = 360 / cardCount;

  const onDragStart = (e) => {
    e.preventDefault();
    setIsDragging(true);
    setStartX(e.clientX || e.touches[0].clientX);
    setStartAngle(angle);
  };

  const onDrag = (e) => {
    if (!isDragging) return;
    const x = e.clientX || e.touches[0].clientX;
    const deltaX = x - startX;
    const deltaAngle = deltaX / 2;
    setAngle(startAngle + deltaAngle);
  };

  const onDragEnd = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    const ring = ringRef.current;

    ring.addEventListener("mousedown", onDragStart);
    ring.addEventListener("touchstart", onDragStart);

    window.addEventListener("mousemove", onDrag);
    window.addEventListener("touchmove", onDrag);

    window.addEventListener("mouseup", onDragEnd);
    window.addEventListener("touchend", onDragEnd);

    return () => {
      ring.removeEventListener("mousedown", onDragStart);
      ring.removeEventListener("touchstart", onDragStart);

      window.removeEventListener("mousemove", onDrag);
      window.removeEventListener("touchmove", onDrag);

      window.removeEventListener("mouseup", onDragEnd);
      window.removeEventListener("touchend", onDragEnd);
    };
  }, [isDragging, startX, startAngle, angle]);

  return (
    <div className="carousel-container">
      <div
        className="ring"
        ref={ringRef}
        style={{ transform: `rotate(${angle}deg)` }}
      >
        {items.map((item, i) => {
          const theta = anglePerItem * i;
          const x = radius * Math.cos((theta * Math.PI) / 180);
          const y = radius * Math.sin((theta * Math.PI) / 180);

          return (
            <div
              key={item.id}
              className="card"
              style={{
                background: item.color,
                transform: `translate(${x}px, ${y}px) rotate(${-angle}deg)`,
              }}
            >
              <h4>{item.title}</h4>
            </div>
          );
        })}
      </div>
    </div>
  );
}
