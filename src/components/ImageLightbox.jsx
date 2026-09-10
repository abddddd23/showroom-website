import React, { useState, useEffect } from "react";

export default function ImageLightbox({ images = [], mainImage, alt = "Photo de la voiture" }) {
  // Combine main image and extra images into one unique list
  const allImages = [];
  if (mainImage) allImages.push(mainImage);
  if (images && images.length > 0) {
    images.forEach((img) => {
      const url = img.image_url || img;
      if (url && !allImages.includes(url)) {
        allImages.push(url);
      }
    });
  }

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(e) {
      if (!isOpen) return;
      if (e.key === "Escape") setIsOpen(false);
      if (e.key === "ArrowRight") {
        setCurrentIndex((prev) => (prev + 1) % allImages.length);
      }
      if (e.key === "ArrowLeft") {
        setCurrentIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, allImages.length]);

  if (allImages.length === 0) {
    return (
      <div className="gallery-main-wrap">
        <img src="/image.jpeg" alt={alt} className="gallery-main-img" />
      </div>
    );
  }

  const activeSrc = allImages[currentIndex] || allImages[0];

  return (
    <div className="gallery-component">
      {/* Main Image Display */}
      <div className="gallery-main-wrap" onClick={() => setIsOpen(true)}>
        <img src={activeSrc} alt={alt} className="gallery-main-img" />
        <div className="gallery-zoom-hint">
          <span>🔍</span> Cliquer pour agrandir ({currentIndex + 1}/{allImages.length})
        </div>
      </div>

      {/* Thumbnails Row */}
      {allImages.length > 1 && (
        <div className="gallery-thumbs-row">
          {allImages.map((src, index) => (
            <button
              key={index}
              className={`gallery-thumb-btn ${index === currentIndex ? "active" : ""}`}
              onClick={() => setCurrentIndex(index)}
              type="button"
            >
              <img src={src} alt={`${alt} - vue ${index + 1}`} />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {isOpen && (
        <div className="lightbox-overlay" onClick={() => setIsOpen(false)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="lightbox-close"
              onClick={() => setIsOpen(false)}
              aria-label="Fermer"
            >
              ✕
            </button>

            {allImages.length > 1 && (
              <button
                className="lightbox-nav-btn prev"
                onClick={() => setCurrentIndex((prev) => (prev - 1 + allImages.length) % allImages.length)}
                aria-label="Image précédente"
              >
                ‹
              </button>
            )}

            <div className="lightbox-image-container">
              <img src={activeSrc} alt={alt} className="lightbox-full-img" />
              <div className="lightbox-counter">
                {currentIndex + 1} / {allImages.length}
              </div>
            </div>

            {allImages.length > 1 && (
              <button
                className="lightbox-nav-btn next"
                onClick={() => setCurrentIndex((prev) => (prev + 1) % allImages.length)}
                aria-label="Image suivante"
              >
                ›
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
