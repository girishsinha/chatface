import { Router } from "express";
import { getResponse } from "../controllers/chatController.js";


const router = Router();
router
    .route("/:contactName").post(getResponse)



export default router