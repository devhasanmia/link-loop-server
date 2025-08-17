import config from "../../config";
import AppError from "../../errorHelpers/AppError";
import { StatusCode } from "../../utils/statusCode";
import { IUser } from "../user/user.interface";
import User from "../user/user.model";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const register = async (payload: IUser) => {
    const user = await User.create(payload);
    return user;
};

const login = async (payload: Pick<IUser, 'email' | 'password'>) => {
    const { email, password } = payload;
    const user = await User.findOne({ email });
    if (!user) {
        throw new AppError(StatusCode.BadRequest, "Invalid Credentials");
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new AppError(StatusCode.BadRequest, "Invalid Credentials");
    }
    const accessToken = jwt.sign(
        {
            name: user.name,
            id: user._id,
            email: user.email,
        },
        config.jwt.secret,
        { expiresIn: "30d" }
    );
    const data = await User.findById(user._id).select("-password -__v");
    return {
        data,
        token: accessToken,
    };
};
export const authService = {
    register,
    login
};
