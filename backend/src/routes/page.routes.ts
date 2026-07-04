import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware";
import { validate } from "../middleware/validate.middleware";
import { createPageSchema, updatePageSchema, pageIdParamSchema } from "../validators/page.validator";
import * as pageController from "../controllers/page.controller";

const router = Router();

router.use(requireAuth);
router.post("/", validate(createPageSchema), pageController.createPage);
router.get("/archived", pageController.listArchivedPages);
router.get("/:id", validate(pageIdParamSchema), pageController.getPage);
router.patch("/:id", validate(updatePageSchema), pageController.updatePage);
router.delete("/:id", validate(pageIdParamSchema), pageController.deletePage);
router.post("/:id/archive", validate(pageIdParamSchema), pageController.archivePage);
router.post("/:id/restore", validate(pageIdParamSchema), pageController.restorePage);

export default router;
