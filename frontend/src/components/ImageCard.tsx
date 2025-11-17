import { deleteImage } from "../api/imageApi";
import type { ImageType } from "../types/Image";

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
    <div className="relative group bg-white shadow rounded-xl overflow-hidden">
      <img
        src={src}
        alt={image.filename}
        className="w-full h-40 object-cover"
      />

      <button
        onClick={handleDelete}
        className="absolute top-2 right-2 bg-red-500 text-white text-sm px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition"
      >
        Delete
      </button>
    </div>
  );
}
