import { Router } from "express";
import {
  createClaim,
  fetchUserClaims,
} from "../controllers/claim.controller";
import { protect } from "../middleware/auth.middleware";

const router = Router();


router.post("/", protect, createClaim);

router.get("/my", protect, fetchUserClaims);

router.post("/", protect, createClaim);


export default router;
