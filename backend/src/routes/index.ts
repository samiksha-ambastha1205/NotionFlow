import { Router } from "express";
import authRoutes from "./auth.routes";
import profileRoutes from "./profile.routes";
import workspaceRoutes from "./workspace.routes";
import pageRoutes from "./page.routes";
import favoriteRoutes from "./favorite.routes";
import searchRoutes from "./search.routes";
import dashboardRoutes from "./dashboard.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/profile", profileRoutes);
router.use("/workspaces", workspaceRoutes);
router.use("/pages", pageRoutes);
router.use("/favorites", favoriteRoutes);
router.use("/search", searchRoutes);
router.use("/dashboard", dashboardRoutes);

export default router;
