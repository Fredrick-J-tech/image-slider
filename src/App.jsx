import image1 from "./images/image1.jpg";
import image2 from "./images/image2.jpg";
import image3 from "./images/image3.jpg";
import image4 from "./images/image4.jpg";
import { useState } from "react";
import "./App.css";

function App() {
  const images = [image1, image2, image3, image4];
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = () => {
    setCurrentImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const previousImage = () => {
    setCurrentImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <div className="container">
      <button onClick={previousImage}>◀</button>
      <img src={images[currentImage]} alt="slider" />
      <button onClick={nextImage}>▶</button>
    </div>
  );
}

export default App;