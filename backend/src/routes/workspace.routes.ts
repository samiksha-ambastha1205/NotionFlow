import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware";
import { validate } from "../middleware/validate.middleware";
import {
  createWorkspaceSchema,
  updateWorkspaceSchema,
  workspaceIdParamSchema,
} from "../validators/workspace.validator";
import * as workspaceController from "../controllers/workspace.controller";

const router = Router();

router.use(requireAuth);
router.post("/", validate(createWorkspaceSchema), workspaceController.createWorkspace);
router.get("/", workspaceController.listWorkspaces);
router.get("/:id", validate(workspaceIdParamSchema), workspaceController.getWorkspace);
router.patch("/:id", validate(updateWorkspaceSchema), workspaceController.updateWorkspace);
router.delete("/:id", validate(workspaceIdParamSchema), workspaceController.deleteWorkspace);

export default router;
