import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware";
import { validate } from "../middleware/validate.middleware";
import { addFavoriteSchema, removeFavoriteSchema } from "../validators/favorite.validator";
import * as favoriteController from "../controllers/favorite.controller";

const router = Router();

router.use(requireAuth);
router.get("/", favoriteController.listFavorites);
router.post("/", validate(addFavoriteSchema), favoriteController.addFavorite);
router.delete("/:pageId", validate(removeFavoriteSchema), favoriteController.removeFavorite);

export default router;
