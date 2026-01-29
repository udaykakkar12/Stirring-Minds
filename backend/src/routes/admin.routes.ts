import { Router } from "express";
import {
  getAllClaims,
  approveClaim,
  rejectClaim,
} from "../controllers/admin.controller";
import { protect } from "../middleware/auth.middleware";

const router = Router();


router.get("/claims", protect, getAllClaims);
router.patch("/claims/:id/approve", protect, approveClaim);
router.patch("/claims/:id/reject", protect, rejectClaim);

export default router;
