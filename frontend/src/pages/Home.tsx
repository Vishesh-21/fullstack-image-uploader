import UploadBox from "../components/UploadBox";
import Gallery from "../components/Gallery";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto py-4 px-10">
      <h1 className="text-2xl font-bold mb-4">Mini Image Gallery</h1>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar */}
        <div className="md:w-[32%] flex-shrink-0">
          <UploadBox onUploadSuccess={() => window.location.reload()} />
        </div>

        {/* Right Content */}
        <div className="flex-1">
          <Gallery />
        </div>
      </div>
    </div>
  );
}
