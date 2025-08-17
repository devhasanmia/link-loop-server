import { RequestHandler } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { authService } from "./auth.service";

const register: RequestHandler = catchAsync(async (req, res) => {
    const payload = req.body;
    const user = await authService.register(payload);
    res.status(200).json({
        success: true,
        statusCode: 200,
        message: "User registered successfully",
        data: user,
    });
});

const login: RequestHandler = catchAsync(async (req, res) => {
    const payload = req.body;
    const user = await authService.login(payload);
    res.status(200).json({
        success: true,
        statusCode: 200,
        message: "User logged in successfully",
        token: user.token,
        data: user.data,
    });
}
);


export const AuthController = {
    register,
    login,
};
