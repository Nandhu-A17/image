import React, { useState } from "react";
import "./App.css";

function App() {
  const images = [
    "https://picsum.photos/id/1015/400/250",
    "https://picsum.photos/id/1016/400/250",
    "https://picsum.photos/id/1018/400/250"
  ];

  const [index, setIndex] = useState(0);

  const nextImage = () => {
    setIndex((index + 1) % images.length);
  };

  const prevImage = () => {
    setIndex((index - 1 + images.length) % images.length);
  };

  return (
    <div className="container">
      <h1>Image Carousel</h1>

      <img src={images[index]} alt="Carousel" />

      <br />

      <button onClick={prevImage}>Previous</button>

      <button onClick={nextImage}>Next</button>
    </div>
  );
}

export default App;