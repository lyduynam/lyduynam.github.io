"use client";

import { useState, useRef } from "react";

const images = [
  "/images/hobbies/football.jpg",
  "/images/hobbies/football_2.jpg",
  "/images/hobbies/singing_1.jpg",
  "/images/hobbies/singing_2.jpg",
];

export default function HobbiesGallery() {
  const [selectedImage, setSelectedImage] = useState(null);
  const dialogRef = useRef(null);

  function openImage(src) {
    setSelectedImage(src);
    dialogRef.current.showModal();
  }

  function closeImage() {
    dialogRef.current.close();
  }

  return (
    <>
      <div className="hobbies-gallery">
        {images.map((src, index) => (
          <button
            key={src}
            type="button"
            className="hobbies-image"
            onClick={() => openImage(src)}
            aria-label={`View photo ${index + 1}`}
          >
            <img
              src={src}
              alt={`Hobbies photo ${index + 1}`}
              loading="lazy"
            />
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="hobbies-modal"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeImage();
        }}
        aria-label="Photo viewer"
      >
        <div className="hobbies-modal-content">
          <button
            type="button"
            className="hobbies-modal-close"
            onClick={closeImage}
            aria-label="Close image"
          >
            <svg width="20" height="20" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round">
              <path d="M6 6L18 18M18 6L6 18" />
            </svg>
          </button>

          {selectedImage && (
            <img src={selectedImage} alt="Selected photo" />
          )}
        </div>
      </dialog>
    </>
  );
}