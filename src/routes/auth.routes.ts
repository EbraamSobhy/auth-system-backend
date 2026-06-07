import { Router } from "express";
import {
    signup,
    login,
    profile,
} from "../controllers/auth.controller";

import { authenticate } from "../middleware/auth.middleware";

const router = Router();

router.post("/signup", signup);
router.post("/login", login);

router.get("/profile", authenticate, profile);

export default router;
