import express from "express";
import { validateRequest } from "../../middlewares/validateRequest";
import AuthValidation from "../user/user.validation";
import { AuthController } from "./auth.controller";
const router = express.Router();

router.post("/register", validateRequest(AuthValidation.userValidationSchema), AuthController.register);
router.post("/login", validateRequest(AuthValidation.loginSchema), AuthController.login);

export const AuthRoutes = router;
