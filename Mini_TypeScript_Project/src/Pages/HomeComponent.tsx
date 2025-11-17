import React, { useEffect, useState, useRef } from "react";
import ImageGrid from "../components/ImageGrid/ImageGrid";
import Loader from "../components/Loader/Loader";
import SearchBar from "../components/SearchBar/SearchBar";
import { fetchImages } from "../services/api";
import type { ImageData } from "../types/ImageData";


const ITEMS_PER_PAGE = 9;

const HomeComponent: React.FC = () => {
  const [images, setImages] = useState<ImageData[]>([]);
  const [filteredImages, setFilteredImages] = useState<ImageData[]>([]);
  const [page, setPage] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [hasMore, setHasMore] = useState<boolean>(true);

  const loaderRef = useRef<HTMLDivElement>(null);

  const loadImages = async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    setError("");

    try {
      const data = await fetchImages(page, ITEMS_PER_PAGE);
      if (data.length === 0) {
        setHasMore(false);
        return;
      }
      setImages((prev) => [...prev, ...data]);
    } catch {
      setError("Failed to load images. Please try again later.");
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadImages();
  }, [page]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !loading && hasMore && !searchTerm) {
        setPage((prev) => prev + 1);
      }
    });
    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [loading, hasMore, searchTerm]);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    if (!term.trim()) {
      setFilteredImages([]);
      return;
    }
    const filtered = images.filter((img) =>
      img.author.toLowerCase().includes(term.toLowerCase())
    );
    setFilteredImages(filtered);
  };

  const displayImages = searchTerm ? filteredImages : images;

  return (
  <>
    <SearchBar onSearch={handleSearch} />
    {(() => {
      if (error) {
        return <p style={{ color: "red", textAlign: "center" }}>{error}</p>;
      } else if (loading && images.length === 0) {
        return <Loader type="full" />;
      } else {
        return (
          <>
            <ImageGrid info={displayImages} />
            {!searchTerm ? (
              <div ref={loaderRef}>{loading ? <Loader type="bottom" /> : null}</div>
            ) : null}
          </>
        );
      }
    })()}
  </>
);
};

export default HomeComponent;