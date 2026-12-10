// import express from "express";

// import {
//   sendCode,
//   verifyCode,
// } from "../controllers/verificationController.js";

// const router = express.Router();

// router.post("/send-code", sendCode);
// router.post("/verify-code", verifyCode);

// export default router;

import express from "express";
import multer from "multer";

import {
  sendCode,
  verifyCode,
} from "../controllers/verificationController.js";

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Формати расм иҷозат дода намешавад."));
    }
  },
});

router.post("/send-code", sendCode);
router.post("/verify-code", upload.single("img"), verifyCode);

export default router;
