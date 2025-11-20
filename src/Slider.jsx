 

import React, { useRef, useEffect, useState } from "react";
import "./slider.css";

export default function Slider() {
  const scrollerRef = useRef(null);
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  
  const items = Array.from({ length: 8 }).map((_, i) => ({
    id: i + 1,
    title: `Project ${i + 1}`,
    desc: "A beautiful project card created with React only.",
  }));

  const infiniteItems = [...items, ...items, ...items];  
  const handleMouseDown = (e) => {
    isDown.current = true;
    startX.current = e.pageX - scrollerRef.current.offsetLeft;
    scrollLeft.current = scrollerRef.current.scrollLeft;
  };

  const handleMouseLeave = () => {
    isDown.current = false;
  };

  const handleMouseUp = () => {
    isDown.current = false;
  };

  const handleMouseMove = (e) => {
    if (!isDown.current) return;
    e.preventDefault();
    const x = e.pageX - scrollerRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    scrollerRef.current.scrollLeft = scrollLeft.current - walk;

    maintainInfiniteScroll();
  };

 
  const maintainInfiniteScroll = () => {
    const el = scrollerRef.current;
    const scrollWidth = el.scrollWidth / 3;

    if (el.scrollLeft <= 0) {
      el.scrollLeft = scrollWidth;
    } else if (el.scrollLeft >= scrollWidth * 2) {
      el.scrollLeft = scrollWidth;
    }
  };

  useEffect(() => {
    const el = scrollerRef.current;
    el.scrollLeft = el.scrollWidth / 3; 
  }, []);

  return (
    <div className="slider-wrapper">
     

      <div
        className="scroller"
        ref={scrollerRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        onTouchStart={(e) => handleMouseDown(e.touches[0])}
        onTouchMove={(e) => handleMouseMove(e.touches[0])}
        onTouchEnd={handleMouseUp}
      >
        {infiniteItems.map((item, index) => (
          <div className="card" key={index}>
            <div className="card-thumb" />
            <div className="card-body">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}

        <div className="end-space" />
      </div>
    </div>
  );
}

