import { validateImage } from "../utils/validateImage.js";
import { saveImage, getAllImages, deleteImage } from "../services/image.services.js";

export function uploadImage(req, res, next) {
  try {
    validateImage(req.file);
    const saved = saveImage(req.file);
    res.status(201).json({ message: "Image uploaded", image: saved });
  } catch (err) {
    next(err);
  }
}

export function getImages(req, res) {
  res.json(getAllImages());
}

export function removeImage(req, res, next) {
  try {
    deleteImage(req.params.id);
    res.json({ message: "Image deleted" });
  } catch (err) {
    next(err);
  }
}
