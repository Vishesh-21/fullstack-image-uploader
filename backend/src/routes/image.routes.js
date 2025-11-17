import { Router } from "express";
import upload from "../config/multerConfig.js";
import {
  uploadImage,
  getImages,
  removeImage,
} from "../controllers/image.controller.js";

const router = Router();

router.post("/upload", upload.single("image"), uploadImage);
router.get("/images", getImages);
router.delete("/images/:id", removeImage);

export default router;
