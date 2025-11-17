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


  if(images.length === 0) return <div className="text-center font-bold text-black/20 text-[4rem] mt-14">No images found</div>;

  return (
    <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[240px]">
      {images.map((img, index) => (
        <div key={img.id}>
          <ImageCard image={img} onDelete={load} />
        </div>
      ))}
    </div>
  );
}
