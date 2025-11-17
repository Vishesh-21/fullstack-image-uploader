import { useState } from "react";
import { uploadImage } from "../api/imageApi";
import { Upload, Image as ImageIcon, Loader2, X } from "lucide-react";

interface Props {
  onUploadSuccess: () => void;
}

export default function UploadBox({ onUploadSuccess }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      setProgress(0);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    try {
      setLoading(true);
      setProgress(0);

      await uploadImage(file, (p) => setProgress(p));
      onUploadSuccess();

      setFile(null);
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col gap-4">
      {/* Upload area */}
      <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-6 cursor-pointer hover:border-gray-400 transition">
        <ImageIcon className="w-10 h-10 text-gray-500 mb-2" />
        <p className="text-gray-700 font-medium">Select an image</p>
        <p className="text-gray-400 text-sm">PNG or JPEG • Max 3MB</p>
        <input
          type="file"
          accept="image/png, image/jpeg"
          onChange={handleFileSelect}
          className="hidden"
        />
      </label>

      {/* Selected file preview */}
      {file && (
        <div className="flex items-center justify-between px-3 py-2 bg-gray-50 border rounded-lg">
          <div className="flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-gray-600" />
            <p className="text-gray-700 text-[0.8rem] font-medium">{file.name}</p>
          </div>

          <button
            onClick={() => setFile(null)}
            className="text-xs text-red-500 hover:underline"
          >
            <X />
          </button>
        </div>
      )}

      {/* Upload button */}
      <button
        onClick={handleUpload}
        disabled={!file || loading}
        className="flex items-center justify-center gap-2 bg-black text-white py-2 rounded-lg hover:bg-gray-900 disabled:bg-gray-300 transition"
      >
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Upload className="w-4 h-4" />
        )}
        {loading ? "Uploading..." : "Upload Image"}
      </button>

      {/* Progress bar */}
      {progress > 0 && (
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </div>
  );
}
