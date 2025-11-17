import React from "react";
import ImageCard from "../ImageCard/ImageCard";
import type { ImageData } from "../../types/ImageData";
import "./ImageGrid.css";

interface ImageGridProps {
  info: ImageData[];
}

const ImageGrid: React.FC<ImageGridProps> = ({ info }) => {
  const getPosition = (index: number): "left" | "center" | "right" => {
    const positionInRow = index % 3;
    if (positionInRow === 0) return "left";
    if (positionInRow === 1) return "center";
    return "right";
  };

  return (
    <div className="image-grid-container">
      <div className="image-grid">
        {info.map((img, index) => (
          <ImageCard key={img.id} myData={img} position={getPosition(index)} />
        ))}
      </div>
    </div>
  );
};

export default ImageGrid;