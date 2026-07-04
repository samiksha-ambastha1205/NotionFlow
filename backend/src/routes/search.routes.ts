import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware";
import * as searchController from "../controllers/search.controller";

const router = Router();

router.use(requireAuth);
router.get("/", searchController.search);

export default router;
