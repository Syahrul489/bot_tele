"use client";

import { useState } from "react";

export default function Gallery360() {
  const [selectedImage, setSelectedImage] = useState(0);

  const images = [
    {
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
      title: "Pemandangan Pegunungan",
    },
    {
      url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
      title: "Hutan Hijau",
    },
    {
      url: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800",
      title: "Air Terjun",
    },
    {
      url: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800",
      title: "Sunrise View",
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow-xl overflow-hidden">
      <div className="relative h-96 bg-gray-900">
        <img
          src={images[selectedImage].url}
          alt={images[selectedImage].title}
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
          <h3 className="text-white text-xl font-bold">{images[selectedImage].title}</h3>
          <p className="text-gray-300 text-sm">Klik thumbnail untuk melihat gambar lain</p>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-2 p-4 bg-gray-100">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(index)}
            className={`relative h-20 rounded-lg overflow-hidden transition-all ${
              selectedImage === index
                ? "ring-4 ring-emerald-500 scale-105"
                : "hover:scale-105 opacity-70 hover:opacity-100"
            }`}
          >
            <img
              src={image.url}
              alt={image.title}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
