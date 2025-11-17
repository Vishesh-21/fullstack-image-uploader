import UploadBox from "../components/UploadBox";
import Gallery from "../components/Gallery";

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-semibold mb-6">Mini Image Gallery</h1>

      <UploadBox onUploadSuccess={() => window.location.reload()} />

      <Gallery />
    </div>
  );
}
