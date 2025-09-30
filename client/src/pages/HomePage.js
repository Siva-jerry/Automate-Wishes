import React, { useEffect, useRef } from "react";
import { ReactComponent as BlobSVG } from "../assets/blob.svg";
import { ReactComponent as LightLinesSVG } from "../assets/light-lines.svg";
import gsap from "gsap";
import "../animations/heroAnimation.js";

function HomePage() {
  const heroRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      heroRef.current,
      { opacity: 0, y: 80 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
    );
  }, []);

  return (
    <section className="hero-section" ref={heroRef}>
      <BlobSVG className="hero-bg-svg" />
      <div className="hero-content">
        <h1>
          Welcome to <span className="fancy">Automate Wishes</span>
        </h1>
        <p>
          Event registration, library management, and more—styled with unique graphics and silky-smooth animation.{" "}
        </p>
        <button className="cta-btn">Get Started</button>
      </div>
      <LightLinesSVG className="lines-decoration" />
    </section>
  );
}

export default HomePage;

/* For SVGs: Place a downloaded SVG (e.g., blob shapes from svgbackgrounds.com) in src/assets/blob.svg and src/assets/light-lines.svg */