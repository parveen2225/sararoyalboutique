import { Router } from "express";
import { getAdminState, replaceAdminState } from "../controllers/adminController";

const router = Router();

router.get("/state", getAdminState);
router.put("/state", replaceAdminState);

export default router;
