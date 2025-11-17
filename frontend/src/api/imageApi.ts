import axiosClient from "./axiosClient";

export const uploadImage = (file: File, onProgress: (p: number) => void) => {
  const formData = new FormData();
  formData.append("image", file);

  return axiosClient.post("/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress: (e) => {
      if (e.total) {
        const percent = Math.round((e.loaded * 100) / e.total);
        onProgress(percent);
      }
    }
  });
};

export const fetchImages = () => axiosClient.get("/images");

export const deleteImage = (id: string) =>
  axiosClient.delete(`/images/${id}`);
