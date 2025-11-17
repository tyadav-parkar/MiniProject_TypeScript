import type { ImageData } from "../types/ImageData";


export const fetchImages = async (page: number, limit: number): Promise<ImageData[]> => {
  const res = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=${limit}`);
  if (!res.ok) throw new Error("Failed to fetch images");
  return await res.json();
};

