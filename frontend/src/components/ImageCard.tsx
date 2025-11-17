import { deleteImage } from "../api/imageApi";
import type { ImageType } from "../types/Image";
import { X } from "lucide-react";

interface Props {
  image: ImageType;
  onDelete: () => void;
}

export default function ImageCard({ image, onDelete }: Props) {
  // console.log(image.data.data);
  const uint8 = new Uint8Array(image.data.data);
  const binary = uint8.reduce(
    (data, byte) => data + String.fromCharCode(byte),
    ""
  );
  const base64 = btoa(binary);

  const src = `data:${image.mimetype};base64,${base64}`;

  const handleDelete = async () => {
    await deleteImage(image.id);
    onDelete();
  };

  return (
    <div className="relative group rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer">
      {/* Image with smooth zoom on hover */}
      <img
        src={src}
        alt={image.filename}
        className="w-full h-40 object-cover transform group-hover:scale-105 transition-transform duration-500"
      />

      {/* Delete button */}
      <button
        onClick={handleDelete}
        className="
      absolute top-2 right-2
      p-2 rounded-full
      bg-black/50 backdrop-blur-md
      text-white
      opacity-0 group-hover:opacity-100
      transition-all duration-300
      hover:bg-red-600
      hover:scale-110
    "
      >
        <X size={16} />
      </button>
    </div>
  );
}
