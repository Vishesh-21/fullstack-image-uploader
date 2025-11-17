import { useEffect, useState } from "react";
import { fetchImages } from "../api/imageApi";
import ImageCard from "./ImageCard";
import type{ ImageType } from "../types/Image";

export default function Gallery() {
  const [images, setImages] = useState<ImageType[]>([]);

  const load = async () => {
    const res = await fetchImages();
    setImages(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
      {images.map((img) => (
        <ImageCard key={img.id} image={img} onDelete={load} />
      ))}
    </div>
  );
}
