import React, { useEffect, useState } from "react";
import "./GallerySection.css";
import img1 from "../images/img1.png";
import img2 from "../images/img2.png";
import img3 from "../images/img3.png";
import img4 from "../images/img4.png";
import img5 from "../images/img5.png";
import img6 from "../images/img6.png";
import model1 from "../images/model1.png";
import model2 from "../images/model2.png";
import model3 from "../images/model3.png";

function GallerySection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const models = [model1, model2, model3];


  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % models.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [models.length]);

  return (
    <section className="gallery-section">
      {}
      <div className="gallery-grid">
        <div className="gallery-card">
          <img src={img1} alt="beauty" />
          <div className="gallery-text">
            <p>
              Turning a wall into our story. <br />
              Have you seen our mural in NYC?
            </p>
            <span>Share your moments with us.</span>
          </div>
        </div>
        <div className="gallery-card"><img src={img2} alt="beauty" /></div>
        <div className="gallery-card"><img src={img3} alt="beauty" /></div>
        <div className="gallery-card"><img src={img4} alt="beauty" /></div>
        <div className="gallery-card"><img src={img5} alt="beauty" /></div>
        <div className="gallery-card"><img src={img6} alt="beauty" /></div>
      </div>

      {}
      <div className="stats-bar">
        <div className="stat-item">
          <h3>1234+</h3>
          <p>Person</p>
        </div>
        <div className="stat-item">
          <h3>1234+</h3>
          <p>Akniyet</p>
        </div>
        <div className="stat-item">
          <h3>1234+</h3>
          <p>Akniyet</p>
        </div>
        <div className="stat-item">
          <h3>1234+</h3>
          <p>Akniyet</p>
        </div>
      </div>

      {}
      <div className="carousel-container">
        <div
          className="carousel-track"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {models.map((img, index) => (
            <div key={index} className="carousel-slide">
              <img src={img} alt={`model-${index}`} />
            </div>
          ))}
        </div>

        {}
        <div className="carousel-dots">
          {models.map((_, index) => (
            <span
              key={index}
              className={`dot ${index === currentIndex ? "active" : ""}`}
              onClick={() => setCurrentIndex(index)}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GallerySection;
