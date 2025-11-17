import { v4 as uuid } from "uuid";

const images = new Map();

export function saveImage(file) {
  const id = uuid();

  const newImage = {
    id,
    filename: file.originalname,
    mimetype: file.mimetype,
    data: file.buffer,
  };

  images.set(id, newImage);
  return newImage;
}

export function getAllImages() {
  return Array.from(images.values());
}

export function deleteImage(id) {
  if (!images.has(id)) {
    throw new Error("Image not found");
  }

  images.delete(id);
}
