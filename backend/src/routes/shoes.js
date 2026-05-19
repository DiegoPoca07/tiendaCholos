import express from "express";
import shoessController from "../controllers/shoesController.js";
import multer from "multer"
import { validateAuthToken } from "../middlewares/validateAuthToken.js";


const router = express.Router();

const upload= multer({dest: "public/"})


router
  .route("/")
  .get(shoessController.getshoes)
  .post(
    validateAuthToken(["admin", "employee", "customer"]),
    upload.single("images"),
    shoessController.createshoes
  );

router
  .route("/:id")
  .put(
    validateAuthToken(["admin", "employee", "customer"]),
    upload.single("images"),
    shoessController.updateshoes
  )
  .delete(
    validateAuthToken(["admin", "employee", "customer"]),
    shoessController.deletedshoes
  );

export default router;