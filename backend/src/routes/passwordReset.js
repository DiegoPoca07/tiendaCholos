import express from "express";
import passwordResetController from "../controllers/passwordResetController.js";

const router = express.Router();

router.post("/request", passwordResetController.requestReset);
router.post("/verify", passwordResetController.verifyToken);
router.post("/reset", passwordResetController.resetPassword);

export default router;
