import { useEffect, useRef } from "react";
import "../style/Hero.css";

// Import your images
import img1 from "../assets/bridge-shoot.jpg";
import img2 from "../assets/model-shoot.jpg";
import img3 from "../assets/brithdayshoot.jpg";
import img4 from "../assets/Hero-background.jpg";
// Add more if you have them

export default function ScrollingBackground() {
  const gridRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (gridRef.current) {
        // Scroll speed control (0.4 = slower movement)
        const offset = -window.scrollY * 0.4;
        gridRef.current.style.transform = `rotate(-12deg) translateY(${offset}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="scroll-grid" ref={gridRef}>
        <img src={img1} alt="Photography 1" />
        <img src={img2} alt="Photography 2" />
        <img src={img3} alt="Photography 3" />
        <img src={img4} alt="Photography 4" />
        <img src={img1} alt="Photography 5" />
        <img src={img2} alt="Photography 6" />
        <img src={img3} alt="Photography 7" />
        <img src={img4} alt="Photography 8" />
      </div>
      <div className="scroll-fade"></div>
    </>
  );
}
