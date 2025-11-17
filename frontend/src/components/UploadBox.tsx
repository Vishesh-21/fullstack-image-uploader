import { useState } from "react";
import { uploadImage } from "../api/imageApi";

interface Props {
  onUploadSuccess: () => void;
}

export default function UploadBox({ onUploadSuccess }: Props) {
  const [progress, setProgress] = useState(0);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setProgress(0);
      await uploadImage(file, (p) => setProgress(p));
      onUploadSuccess();
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  return (
    <div className="border-2 border-dashed border-gray-400 rounded-xl p-6 flex flex-col items-center gap-3 bg-white shadow-sm">
      <input
        type="file"
        accept="image/png, image/jpeg"
        onChange={handleFile}
        className="cursor-pointer"
      />

      {progress > 0 && (
        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      )}
    </div>
  );
}
