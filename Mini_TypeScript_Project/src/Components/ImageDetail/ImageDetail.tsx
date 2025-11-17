import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { ImageData } from "../../types/ImageData";
import "./ImageDetail.css";

const ImageDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [image, setImage] = useState<ImageData | null>(null);

  useEffect(() => {
    const fetchDetail = async () => {
      const res = await fetch(`https://picsum.photos/id/${id}/info`);
      const data = await res.json();
      setImage(data);
    };
    fetchDetail();
  }, [id]);

  if (!image) return null;  

  return (
    <div className="image-detail-container">
      <img src={image.download_url} alt={image.author} className="detail-image" />
      <div className="detail-info">
        <h2>{image.author}</h2>
        <p>ID: {image.id}</p>
        <p>Dimensions: {image.width} x {image.height}</p>
        <a href={image.url} target="_blank" >View Original</a>
      </div>
    </div>
  );
};

export default ImageDetail;