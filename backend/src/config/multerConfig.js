import multer from "multer";

const storage = multer.memoryStorage(); 

const upload = multer({
  storage,
  limits: {
    fileSize: 3 * 1024 * 1024 
  },
  fileFilter: (req, file, cb) => {
    const allowed = ["image/jpeg", "image/png"];
    if (!allowed.includes(file.mimetype)) {
      return cb(new Error("Only JPEG and PNG images are allowed"));
    }
    cb(null, true);
  }
});

export default upload;
