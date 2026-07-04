import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware";
import { validate } from "../middleware/validate.middleware";
import { updateProfileSchema, changePasswordSchema } from "../validators/profile.validator";
import * as profileController from "../controllers/profile.controller";

const router = Router();

router.use(requireAuth);
router.get("/", profileController.getProfile);
router.patch("/", validate(updateProfileSchema), profileController.updateProfile);
router.post("/change-password", validate(changePasswordSchema), profileController.changePassword);

export default router;
