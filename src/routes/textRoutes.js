import { Router } from "express";
import { saveText, getLatestText, getAllTexts } from "../controllers/textController.js";

const router = Router();

router.post("/", saveText);
router.get("/latest", getLatestText);
router.get("/", getAllTexts); // fetch all texts

export default router;
