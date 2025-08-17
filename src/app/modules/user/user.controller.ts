import { RequestHandler } from "express";
import User from "./user.model";
import { catchAsync } from "../../utils/catchAsync";

const GetAllUser: RequestHandler = catchAsync(async (req, res) => {
    const user = await User.find().select("-password -__v").sort({ createdAt: -1 });
    res.status(200).json({
        success: true,
        statusCode: 200,
        message: "Users fetched successfully",
        data: user,
    });
});

const GetSingleUser: RequestHandler = catchAsync(async (req, res) => {
    const { id } = req.params;
    const user = await User.findById(id).select("-password -__v");
    res.status(200).json({
        success: true,
        statusCode: 200,
        message: "User fetched successfully",
        data: user,
    });
});


export const UserController = {
    GetAllUser,
    GetSingleUser,
};


