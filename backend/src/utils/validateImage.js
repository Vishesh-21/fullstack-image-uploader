export function validateImage(file) {
  if (!file) {
    throw new Error("File is required");
  }

  const allowed = ["image/jpeg", "image/png"];

  if (!allowed.includes(file.mimetype)) {
    throw new Error("Invalid file type");
  }

  if (file.size > 3 * 1024 * 1024) {
    throw new Error("File size exceeds 3MB");
  }
}
