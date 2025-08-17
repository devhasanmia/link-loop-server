import express from "express";
import { UserController } from "./user.controller";
import { checkAuth } from "../../middlewares/checkAuth";
const router = express.Router();

router.get("/get-all-users", UserController.GetAllUser);
router.get("/get-single-user/:id",checkAuth(),UserController.GetSingleUser);
export const UserRoutes = router;
