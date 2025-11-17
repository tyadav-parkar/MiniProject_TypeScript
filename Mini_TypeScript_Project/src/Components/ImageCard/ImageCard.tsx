import React from "react";
import { useNavigate } from "react-router-dom";
import type { ImageData } from "../../types/ImageData";
import "./ImageCard.css";

interface ImageCardProps {
  myData: ImageData;
  position: "left" | "center" | "right";
}

function ImageCard({ myData, position }: ImageCardProps) {
  const { download_url, author, id } = myData;
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/image/${id}`); 
  };

  return (
    <div className={`image-card image-card-${position}`} onClick={handleClick}>
      <div className="image-wrapper">
        <img src={download_url} alt={author} loading="lazy" />
      </div>
      <div className="image-info">
        <p className="image-author">{author}</p>
        <p className="image-id">ID: {id}</p>
      </div>
    </div>
  );
}

export default ImageCard;