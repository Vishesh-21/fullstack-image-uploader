import { useEffect, useState } from "react";
import { fetchImages } from "../api/imageApi";
import ImageCard from "./ImageCard";
import type { ImageType } from "../types/Image";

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
    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[150px]">
      {images.map((img, index) => (
        <div key={img.id}>
          <ImageCard image={img} onDelete={load} />
        </div>
      ))}
    </div>
  );
}
