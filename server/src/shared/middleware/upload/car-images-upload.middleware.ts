import multer from "multer";

import { HttpError } from "../../types/http-error.js";

const MAX_IMAGE_SIZE_IN_BYTES = 5 * 1024 * 1024;
const MAX_IMAGE_COUNT = 10;

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_IMAGE_SIZE_IN_BYTES,
    files: MAX_IMAGE_COUNT,
  },
  fileFilter: (_request, file, callback) => {
    if (!file.mimetype.startsWith("image/")) {
      callback(new HttpError(400, "Only image uploads are allowed."));
      return;
    }

    callback(null, true);
  },
});

export const uploadCarImages = upload.array("images", MAX_IMAGE_COUNT);